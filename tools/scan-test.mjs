#!/usr/bin/env node
/**
 * scan-test.mjs — 扫描器的回归测试。
 *
 * 为什么需要它：`scan.mjs` 的每条规则都说自己对应一个原子 ID，但「对应」靠自觉。
 * 这里用 fixture 把自觉变成断言：每个已实现的检查必须有一对文件，
 *   eval/fixtures/<ID>-violating.html  → 必须命中 <ID>
 *   eval/fixtures/<ID>-clean.html      → 不许命中 <ID>
 * 要按文件名判的规则（route/error 这类）用目录形式放：eval/fixtures/<ID>-violating/<name>.ts。
 *
 * 没有 fixture 的已实现检查会被列出来——不是错误，是欠账。
 *
 * 用法：node tools/scan-test.mjs
 * 退出码：0 全过 · 1 有用例失败
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const FIX = path.join(process.cwd(), 'eval', 'fixtures');

// ---- 已实现的检查 ----
// 两处来源都要读：core/scan/scan.mjs 里手写的字面量，以及 core/scan/rules/*.mjs 登记的规则。
// 只读前者会让所有模块化规则的对应用例变成「fixture 悬空」——那是工具的口径错，不是规则的错。
const scanSrc = fs.readFileSync(path.join(process.cwd(), 'core', 'scan', 'scan.mjs'), 'utf8');
const inline = [...scanSrc.matchAll(/push\([^,]*,\s*'([A-Z][^']*)'/g)].map((m) => m[1]);

let registered = [];
try {
  const mod = await import(pathToFileURL(path.join(process.cwd(), 'core', 'scan', 'registry.mjs')).href);
  registered = mod.registeredIds();
} catch (e) {
  // 某个规则模块语法坏了不该让整套回归停摆：退回只按字面量判，并把原因说出来
  console.log(`? 规则登记表读不到（${e.message}），本次只按 scan.mjs 的字面量判定`);
}
const implemented = [...new Set([...inline, ...registered])].sort();

// ---- 配对 ----
// 两种放法都认：
//   eval/fixtures/<ID>-violating.html          页面/CSS 规则
//   eval/fixtures/<ID>-violating/<name>.ts     要按**文件名**判的规则（App Router 的 route/error/page）
// 目录形式只放一个文件：规则看的是 ctx.file，多文件会让「哪个文件算用例」含混。
const pairs = new Map();
const put = (id, kind, rel) => {
  const p = pairs.get(id) || {};
  p[kind] = rel;
  pairs.set(id, p);
};
const entries = fs.existsSync(FIX) ? fs.readdirSync(FIX, { withFileTypes: true }) : [];
for (const e of entries) {
  if (e.isFile()) {
    const m = e.name.match(/^(.+)-(clean|violating)\.html?$/i);
    if (m) put(m[1], m[2], e.name);
    continue;
  }
  if (!e.isDirectory()) continue;
  const m = e.name.match(/^(.+)-(clean|violating)$/i);
  if (!m) continue;
  const inner = fs.readdirSync(path.join(FIX, e.name))
    .filter((n) => fs.statSync(path.join(FIX, e.name, n)).isFile());
  if (inner.length !== 1) continue;
  put(m[1], m[2], path.join(e.name, inner[0]));
}

function scan(file) {
  const r = spawnSync(process.execPath, [path.join('tools', 'scan.mjs'), path.join('eval', 'fixtures', file), '--json'], {
    encoding: 'utf8',
  });
  if (r.error) throw r.error;
  if (r.status === 2) throw new Error(`scan.mjs 退出 2（${file}）：${(r.stderr || '').trim()}`);
  try {
    return JSON.parse(r.stdout);
  } catch {
    throw new Error(`scan.mjs 的 --json 输出解析失败（${file}）：${(r.stdout || '').slice(0, 200)}`);
  }
}

const rows = [];
let failed = 0;
for (const [id, p] of [...pairs].sort()) {
  const problems = [];
  if (!p.violating) problems.push('缺违例用例');
  if (!p.clean) problems.push('缺干净用例');
  if (p.violating) {
    try {
      const { findings } = scan(p.violating);
      if (!findings.some((f) => f.id === id)) problems.push('违例文件没有命中');
    } catch (e) { problems.push(String(e.message || e)); }
  }
  if (p.clean) {
    try {
      const { findings } = scan(p.clean);
      const hit = findings.filter((f) => f.id === id);
      if (hit.length) problems.push(`干净文件误报 ${hit.length} 处`);
    } catch (e) { problems.push(String(e.message || e)); }
  }
  if (!implemented.includes(id)) problems.push('该 ID 在 scan.mjs 里没有对应规则（fixture 悬空）');
  if (problems.length) failed++;
  rows.push({ id, ok: !problems.length, problems });
}

const pad = (s, n) => `${s}${' '.repeat(Math.max(0, n - String(s).length))}`;
console.log(`\n扫描器回归：${rows.length} 组 fixture，已实现 ${implemented.length} 条检查\n`);
for (const r of rows) console.log(`${r.ok ? '✓' : '✗'} ${pad(r.id, 12)} ${r.ok ? '通过' : r.problems.join('；')}`);

const noFixture = implemented.filter((id) => !pairs.has(id));
if (noFixture.length) console.log(`\n? 已实现但还没有 fixture：${noFixture.join(' / ')}（欠账，不是失败）`);

const extra = [...pairs.keys()].filter((id) => !implemented.includes(id));
if (extra.length) console.log(`? fixture 没有对应规则：${extra.join(' / ')}`);

console.log(`\n${failed ? '✗' : '✓'} ${rows.length - failed}/${rows.length} 组通过`);
process.exit(failed ? 1 : 0);
