#!/usr/bin/env node
/**
 * core-purity.mjs — 守住「核心与宿主解耦」这条线。
 *
 * 为什么这条线要用工具守：core/ 是唯一打算有一天独立发布的部分（CLI、MCP、别家 Agent）。
 * 它一旦 import 了 `@deepseek-ai/*`，或者读了一次 DSH 的环境变量/配置路径，就再也不是
 * 「纯 Node」了——而这种腐蚀每次只加一行，评审时看不出来，等到要复用时才发现拆不开。
 *
 * 查四件事：
 *   1. `core/**` 不 import 任何 `@deepseek-ai/*`、不读 `DSH_*` 环境变量、不碰 profile 路径；
 *   2. `core/**` 的相对 import 不越出 core/（不能反向依赖 adapters/、tools/、数据目录）；
 *   3. `adapters/dsh/**` 只做胶水：不 import 数据目录，也不自己拼 atlas/ modules/ 的路径；
 *   4. `plugin/lib/core/**` 与 `core/**` 逐字节一致（打包时不许改逻辑）。
 *
 * 用法：node tools/core-purity.mjs
 * 退出码：有 error 即 1。
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CORE = path.join(ROOT, 'core');
const ADAPTER = path.join(ROOT, 'adapters', 'dsh');
const PLUGIN_CORE = path.join(ROOT, 'plugin', 'lib', 'core');

const errors = [];
const ok = (m) => console.log(`✓ ${m}`);

const walk = (dir, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
};

const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');
const coreFiles = walk(CORE).filter((p) => p.endsWith('.mjs'));
if (!coreFiles.length) errors.push('core/ 里没有 .mjs——是不是目录挪了？');

// ---------- 1 + 2. core 的依赖面 ----------
const IMPORT_RE = /(?:^|\n)\s*(?:import|export)[^;\n]*?from\s+['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/g;
for (const f of coreFiles) {
  const src = fs.readFileSync(f, 'utf8');
  const where = rel(f);
  for (const m of src.matchAll(IMPORT_RE)) {
    const spec = m[1] ?? m[2];
    if (!spec) continue;
    if (spec.startsWith('node:')) continue;
    if (spec.startsWith('@deepseek-ai/')) errors.push(`${where} import 了宿主依赖 ${spec}（core 必须零宿主依赖）`);
    else if (!spec.startsWith('.')) errors.push(`${where} import 了外部包 ${spec}（core 只许 node: 内置与相对路径）`);
  }
  for (const m of src.matchAll(/from\s+['"](node:[^'"]+)['"]/g)) {
    if (!['node:fs', 'node:path', 'node:url', 'node:crypto', 'node:os'].includes(m[1])) {
      errors.push(`${where} 用了 ${m[1]}（core 只用 fs/path/url/crypto/os 这几个内置模块）`);
    }
  }
  // 相对 import 不能越出 core/
  for (const m of src.matchAll(/from\s+['"](\.[^'"]+)['"]/g)) {
    const target = path.resolve(path.dirname(f), m[1]);
    if (path.relative(CORE, target).startsWith('..')) {
      errors.push(`${where} 的相对 import ${m[1]} 越出了 core/（core 不能反向依赖 adapters/ 或数据目录）`);
    }
  }
  if (/process\.env\.DSH_|process\.env\[['"]DSH_/.test(src)) errors.push(`${where} 读了 DSH_* 环境变量（那属于适配层）`);
  if (/(?:\.config\/dsh|\/profiles?\/|%APPDATA%)/.test(src)) errors.push(`${where} 里出现了 DSH 的 profile/配置路径`);
}
if (!errors.length) ok(`${coreFiles.length} 个 core 模块零宿主依赖、不越界`);

// ---------- 3. 适配层只做胶水 ----------
const adapterFiles = walk(ADAPTER).filter((p) => p.endsWith('.mjs'));
let adapterImportsCore = 0;
for (const f of adapterFiles) {
  const src = fs.readFileSync(f, 'utf8');
  const where = rel(f);
  if (/from\s+['"][^'"]*core\/[^'"]*['"]/.test(src)) adapterImportsCore++;
  for (const m of src.matchAll(/['"](?:\.\.\/)*\.\.\/(atlas|modules|cases|dist)\//g)) {
    errors.push(`${where} 直接读了数据目录 ${m[1]}/（数据只该经 core/store.mjs 读）`);
  }
  for (const m of src.matchAll(/['"](?:\.\.\/)+(atlas|modules|cases|dist)\//g)) {
    errors.push(`${where} 里出现了数据目录字面量 ${m[1]}/`);
  }
  if (/readFileSync\([^)]*atoms\.json/.test(src)) errors.push(`${where} 自己读了 atoms.json（应在 core/store.mjs 里）`);
}
if (!adapterImportsCore) errors.push('adapters/dsh/ 里没有一处 import core——适配层不会是空的吧？');
else ok(`${adapterFiles.length} 个适配层模块只调 core 的公开函数`);

// ---------- 4. 打包副本逐字节一致 ----------
if (!fs.existsSync(PLUGIN_CORE)) {
  errors.push('plugin/lib/core 不存在（先跑 node tools/build-plugin.mjs）');
} else {
  const pluginFiles = walk(PLUGIN_CORE).filter((p) => p.endsWith('.mjs'));
  const missing = coreFiles.filter((f) => !fs.existsSync(path.join(PLUGIN_CORE, path.relative(CORE, f))));
  const extra = pluginFiles.filter((f) => !fs.existsSync(path.join(CORE, path.relative(PLUGIN_CORE, f))));
  const differ = coreFiles.filter((f) => {
    const p = path.join(PLUGIN_CORE, path.relative(CORE, f));
    return fs.existsSync(p) && !fs.readFileSync(f).equals(fs.readFileSync(p));
  });
  if (missing.length) errors.push(`plugin/lib/core 缺 ${missing.length} 个文件：${missing.slice(0, 3).map(rel).join(', ')}`);
  if (extra.length) errors.push(`plugin/lib/core 多出 ${extra.length} 个文件：${extra.slice(0, 3).map(rel).join(', ')}`);
  if (differ.length) errors.push(`plugin/lib/core 与 core/ 不一致（${differ.length} 个，打包时被改过）：${differ.slice(0, 3).map(rel).join(', ')}`);
  if (!missing.length && !extra.length && !differ.length) ok(`plugin/lib/core 与 core/ 逐字节一致（${coreFiles.length} 个文件）`);
}

if (errors.length) {
  console.error(`\n✗ core-purity：${errors.length} 个错误`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('\n✓ core-purity 通过');
