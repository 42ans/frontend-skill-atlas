#!/usr/bin/env node
/**
 * build-plugin.mjs — 把仓库组装成可安装的 DSH 插件包（plugin/）。
 *
 * 重构后 plugin/ 是**纯产物**：仓库里三份源码拼起来
 *   core/          知识服务本体（纯 Node）        → lib/core/**（逐字节复制，不改一字）
 *   adapters/dsh/  DSH 适配层与包元数据          → lib/index.js、package.json、cordis.patch.yml、locale/
 *   skills/ dist/ atlas/ modules/ cases/ 数据    → skills/、references/
 *
 * 两件必须做对的事：
 *   1. **路径改写**：仓库根相对的 `packs/…`、`atlas/…`、`core/scan/…` 在插件里全都不存在。
 *      tool-skill 让模型「按 resourceBase 解析相对路径」，改错的后果是模型点开一个不存在的
 *      文件，而且它不会报错。
 *   2. **core 逐字节一致**：`lib/core/**` 与 `core/**` 必须一模一样（有闸门断言）。
 *      只要有一个字节不同，就意味着有人偷偷在打包时改了逻辑——那是最难查的一类 bug。
 *
 * 用法：
 *   node tools/build-plugin.mjs            # 生成并清理多余文件
 *   node tools/build-plugin.mjs --check    # 只比对，不写（有漂移则 exit 1）
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const ATLAS = path.join(ROOT, 'atlas');
const CORE = path.join(ROOT, 'core');
const ADAPTER = path.join(ROOT, 'adapters', 'dsh');
const PLUGIN = path.join(ROOT, 'plugin');
const CHECK = process.argv.includes('--check');

const SPDX = '<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->';
const withSpdx = (text) => {
  const m = text.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/);
  return m ? `${m[0]}\n${SPDX}\n\n${text.slice(m[0].length)}` : `${SPDX}\n\n${text}`;
};

// 顺序有意义：长的先替换，否则 `dist/packs/` 会先被 `packs/` 吃掉一半。
// 前置断言 `(?<![\w/.-])` 防止把已经改好的 `references/packs/` 再改一次。
const REWRITES = [
  ['dist/tells/', 'references/tells/'],
  ['dist/packs/', 'references/packs/'],
  ['dist/rules/', 'references/rules/'],
  ['dist/AGENTS.md', 'references/AGENTS.md'],
  ['dist/llms.txt', 'references/llms.txt'],
  ['dist/atoms.json', 'references/atoms.json'],
  ['core/scan/', 'lib/core/scan/'],
  ['tools/scan.mjs', 'scripts/scan.mjs'],
  ['atlas/', 'references/atlas/'],
  ['packs/', 'references/packs/'],
  ['rules/', 'references/rules/'],
  // dist/llms.txt 里的路径相对 dist/ 写的（`tells/catalog.md` 这种），进插件也要加前缀，
  // 否则模型会去包根找一个不存在的 tells/。`dist/` 开头的已在上面先改掉，这里的 lookbehind 不会重复改。
  ['tells/', 'references/tells/'],
  ['AGENTS.md', 'references/AGENTS.md'],
  ['atoms.json', 'references/atoms.json'],
];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const rewrite = (text) => {
  let out = text;
  for (const [from, to] of REWRITES) {
    // 反引号/引号前面的 token 不动：那是代码里的路径片段（path.join(..., 'atoms.json')），
    // 改了会把插件里的路径拼成 references/references/atoms.json。
    out = out.replace(new RegExp(`(?<![-\\w/.'">])${esc(from)}`, 'g'), to);
  }
  return out;
};

const walk = (dir, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
};

/** dest（相对 plugin/）→ 文本内容 */
const files = new Map();
const put = (dest, content) => {
  // 统一用 / 作为键，否则 Windows 的 \ 会让 --check 把每个文件都当成多余
  const key = dest.split(path.sep).join('/');
  if (files.has(key)) throw new Error(`生成冲突：${key} 被写了两次`);
  files.set(key, content.replace(/\r\n/g, '\n'));
};

/** dest → 原始字节（core 用：一个字节都不许变） */
const raw = new Map();
const putRaw = (dest, buf) => {
  const key = dest.split(path.sep).join('/');
  if (raw.has(key) || files.has(key)) throw new Error(`生成冲突：${key} 被写了两次`);
  raw.set(key, buf);
};

// ---------- 1. core → lib/core（逐字节） ----------
for (const f of walk(CORE)) {
  const rel = path.relative(CORE, f).split(path.sep).join('/');
  putRaw(`lib/core/${rel}`, fs.readFileSync(f));
}

// ---------- 2. 适配层 → lib/ ----------
const hostSrc = fs.readFileSync(path.join(ADAPTER, 'host.mjs'), 'utf8');
const HOST_FROM = "from '../../core/";
const HOST_TO = "from './core/";
if (!hostSrc.includes(HOST_FROM)) throw new Error(`adapters/dsh/host.mjs 里没有 "${HOST_FROM}"——插件的 import 路径改写会失效`);
const hostOut = hostSrc.split(HOST_FROM).join(HOST_TO);
if (hostOut.includes("'../../core/")) throw new Error('host.mjs 里还有未改写的 ../../core/ 引用');
put('lib/index.js', hostOut);

// ---------- 2b. 浏览器那一半：入口格式不改，只把构建期常量填进去 ----------
// client.mjs 里的 `__ATLAS_*__` 是文本占位符，不是运行时变量：填不进去就会在浏览器里
// ReferenceError（而且整块插件静默消失），所以下面既有「找不到占位符」也有「替换后有残留」
// 两道断言。填的值全部来自仓库里的单一来源（assets/brand/、modules/、dist/、package.json）。
if (fs.existsSync(path.join(ADAPTER, 'client.mjs'))) {
  const clientSrc = fs.readFileSync(path.join(ADAPTER, 'client.mjs'), 'utf8');
  const { version } = JSON.parse(fs.readFileSync(path.join(ADAPTER, 'package.json'), 'utf8'));
  const full = JSON.parse(fs.readFileSync(path.join(DIST, 'atoms.json'), 'utf8'));
  const sources = JSON.parse(fs.readFileSync(path.join(ROOT, 'modules', 'sources.json'), 'utf8'));
  const modules = fs.readdirSync(path.join(ROOT, 'modules'))
    .filter((f) => f.endsWith('.json') && f !== 'sources.json')
    .map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'modules', f), 'utf8')))
    .filter((m) => typeof m.skill === 'string' && m.skill)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
    .map((m) => ({ id: m.id, title: m.title, skill: m.skill }));

  /** 导航图标用的小尺寸实心标志：去掉 title/尺寸，颜色交给 currentColor。 */
  const compactMark = (svg) => svg
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<title[\s\S]*?<\/title>/g, '')
    .replace(/\s(?:width|height)="[^"]*"/g, '')
    .replace(/\srole="img"/g, '')
    .replace(/\saria-labelledby="t"/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  const tokens = {
    __ATLAS_LOGO__: fs.readFileSync(path.join(ROOT, 'assets', 'brand', 'logo-horizontal.svg'), 'utf8').trim(),
    __ATLAS_MARK__: compactMark(fs.readFileSync(path.join(ROOT, 'assets', 'brand', 'logo-mark-solid.svg'), 'utf8')),
    __ATLAS_MODULES__: modules,
    __ATLAS_STATS__: { atoms: full.count, modules: modules.length, sources: Object.keys(sources).length },
    __ATLAS_VERSION__: version,
  };
  let clientOut = clientSrc.split(HOST_FROM).join(HOST_TO);
  for (const [token, value] of Object.entries(tokens)) {
    if (!clientOut.includes(token)) throw new Error(`adapters/dsh/client.mjs 里没有占位符 ${token}`);
    clientOut = clientOut.split(token).join(JSON.stringify(value));
  }
  if (/__ATLAS_[A-Z]+__/.test(clientOut)) throw new Error('lib/client.js 里还有没替换掉的 __ATLAS_*__ 占位符');
  put('lib/client.js', clientOut);
}

// ---------- 2c. 品牌资源：README 与设置页用的是同一份文件 ----------
// 只收 .svg：assets/brand/ 是给设计稿留的目录，放进去的临时文件不该跟着包走。
const BRAND = path.join(ROOT, 'assets', 'brand');
for (const f of walk(BRAND).filter((f) => f.toLowerCase().endsWith('.svg'))) {
  put(path.join('assets', 'brand', path.relative(BRAND, f)), fs.readFileSync(f, 'utf8'));
}

// 包元数据与静态资源
for (const f of ['package.json', 'cordis.patch.yml', 'icon.svg']) {
  const p = path.join(ADAPTER, f);
  if (!fs.existsSync(p)) throw new Error(`adapters/dsh/ 缺 ${f}`);
  put(f, fs.readFileSync(p, 'utf8'));
}

// README 就是 npm 页面的正文：品牌图用 GitHub 上的绝对 URL，否则 npm 会把相对路径
// 解析成 npmjs.com 上的地址、显示成裂图。包内仍然有一份同名 SVG（脚本与设置页用），
// 但 README 不依赖它，克隆到 GitHub 上也能正常显示。
const readmeSrc = fs.readFileSync(path.join(ADAPTER, 'README.md'), 'utf8');
put('README.md', readmeSrc);
for (const f of walk(path.join(ADAPTER, 'locale'))) {
  put(path.join('locale', path.relative(path.join(ADAPTER, 'locale'), f)), fs.readFileSync(f, 'utf8'));
}

// ---------- 3. 技能：与 dist 保持同一份 ----------
for (const f of walk(path.join(DIST, 'skills'))) {
  put(path.join('skills', path.relative(path.join(DIST, 'skills'), f)), rewrite(fs.readFileSync(f, 'utf8')));
}

// ---------- 4. L0–L2：packs / rules / tells / AGENTS / llms ----------
for (const sub of ['packs', 'rules', 'tells']) {
  for (const f of walk(path.join(DIST, sub))) {
    put(path.join('references', sub, path.relative(path.join(DIST, sub), f)), rewrite(fs.readFileSync(f, 'utf8')));
  }
}
for (const f of ['AGENTS.md', 'llms.txt']) {
  const p = path.join(DIST, f);
  if (fs.existsSync(p)) put(path.join('references', f), rewrite(fs.readFileSync(p, 'utf8')));
}

// ---------- 5. L3：atlas 原文（含页码与引文），排除草稿 ----------
const atlasFiles = walk(ATLAS).filter((p) => {
  const rel = path.relative(ATLAS, p);
  if (rel.split(path.sep)[0] === '_inbox') return false;
  if (path.basename(p).startsWith('_')) return false;
  return p.endsWith('.md');
});
for (const f of atlasFiles) {
  put(path.join('references', 'atlas', path.relative(ATLAS, f)), rewrite(withSpdx(fs.readFileSync(f, 'utf8'))));
}

// ---------- 6. 模块与案例登记（运行时 store 要读） ----------
for (const f of walk(path.join(ROOT, 'modules'))) {
  put(path.join('references', 'modules', path.relative(path.join(ROOT, 'modules'), f)), fs.readFileSync(f, 'utf8'));
}
for (const f of walk(path.join(ROOT, 'cases'))) {
  const src = fs.readFileSync(f, 'utf8');
  put(path.join('references', 'cases', path.relative(path.join(ROOT, 'cases'), f)), f.endsWith('.md') ? withSpdx(src) : src);
}

// ---------- 7. 脚本 ----------
// 扫描器本体在 lib/core/scan/（逐字节复制过了），这里的 CLI 只是壳。
const scanShim = fs.readFileSync(path.join(ROOT, 'tools', 'scan.mjs'), 'utf8');
const SHIM_FROM = "from '../core/scan/cli.mjs'";
const SHIM_TO = "from '../lib/core/scan/cli.mjs'";
if (!scanShim.includes(SHIM_FROM)) throw new Error(`tools/scan.mjs 里没有 "${SHIM_FROM}"——插件的 CLI 壳会指错路径`);
// 除了拼 import，还要走一遍 rewrite：usage 注释里写着 `node tools/scan.mjs …`，
// 而包里没有 tools/，装出来的人照着抄会找不到脚本。
put('scripts/scan.mjs', rewrite(scanShim.split(SHIM_FROM).join(SHIM_TO)));
// render-check 要本机 Chrome 才能跑，是仓库侧的开发工具，不进 npm 包（也就不用改 import 路径）。

// ---------- 8. 机器可读索引：裁到运行时真正要用的字段 ----------
// 不裁剪的话会把条目里的大段正文再抄一份（原文已经在 references/atlas/ 里了）。
// 这里只留 core 在**不读原文**时就要用的字段：目录表（title/summary/type/severity）、
// 分区归属（ref）、筛选与展示（claim/loc）。体征与修复由 lookup 从原文取，不重复带。
const KEEP = ['id', 'title', 'summary', 'type', 'severity', 'detect', 'stance', 'domain', 'platform', 'confidence', 'tier', 'ref', 'loc', 'claim'];
const full = JSON.parse(fs.readFileSync(path.join(DIST, 'atoms.json'), 'utf8'));
const trimmed = {
  license: 'CC-BY-SA-4.0',
  count: full.count,
  note: '运行时子集：只留 core 不读原文就要用的字段，删去 generated（时间戳会让产物无法幂等比对）与 file（路径按 domain 推）。',
  atoms: full.atoms.map((a) => Object.fromEntries(KEEP.filter((k) => a[k] !== undefined).map((k) => [k, a[k]]))),
};
put(path.join('references', 'atoms.json'), `${JSON.stringify(trimmed, null, 2)}\n`);

// ---------- 9. 法律文本跟着包走 ----------
for (const f of ['LICENSE', 'LICENSE-CONTENT', 'LICENSE.md', 'NOTICE']) {
  const p = path.join(ROOT, f);
  if (!fs.existsSync(p)) throw new Error(`缺少 ${f}：插件包必须自带许可正文`);
  put(f, fs.readFileSync(p, 'utf8'));
}

// ---------- 落盘 / 比对 ----------
const abs = (rel) => path.join(PLUGIN, rel);
const exists = new Set(walk(PLUGIN).map((p) => path.relative(PLUGIN, p).split(path.sep).join('/')));
const MANAGED = /^(lib\/|skills\/|references\/|scripts\/|locale\/|assets\/)/;

const drift = [];
for (const [rel, content] of files) {
  const p = abs(rel);
  const cur = fs.existsSync(p) ? fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n') : null;
  if (cur !== content) {
    drift.push(rel);
    if (!CHECK) {
      fs.mkdirSync(path.dirname(p), { recursive: true });
      fs.writeFileSync(p, content, 'utf8');
    }
  }
}
// core 逐字节比对：不做换行归一化，一个字节都不许差
for (const [rel, buf] of raw) {
  const p = abs(rel);
  const cur = fs.existsSync(p) ? fs.readFileSync(p) : null;
  if (!cur || !cur.equals(buf)) {
    drift.push(rel);
    if (!CHECK) {
      fs.mkdirSync(path.dirname(p), { recursive: true });
      fs.writeFileSync(p, buf);
    }
  }
}
// 清理：managed 目录里不再生成的文件要删掉，否则旧域的包会一直留在包里
const stale = [...exists].filter((rel) => MANAGED.test(rel) && !files.has(rel) && !raw.has(rel));
if (!CHECK) {
  for (const rel of stale) fs.rmSync(abs(rel), { force: true });
}
// 非 managed 的多余文件只报告，不删（可能是人手放的临时文件，删了没人知道）
const extra = [...exists].filter((rel) => !MANAGED.test(rel) && !files.has(rel) && !raw.has(rel));

const total = files.size + raw.size;
if (CHECK) {
  if (drift.length || stale.length || extra.length) {
    console.error(`✗ plugin/ 与源不同步：${drift.length} 个待写，${stale.length} 个多余，${extra.length} 个未登记`);
    for (const d of drift.slice(0, 8)) console.error(`  ~ ${d}`);
    for (const s of stale.slice(0, 8)) console.error(`  - ${s}`);
    for (const e of extra.slice(0, 8)) console.error(`  ? ${e}`);
    console.error('\n跑 node tools/build-plugin.mjs 重新生成。');
    process.exit(1);
  }
  console.log(`✓ plugin/ 与源同步（${total} 个生成文件，其中 ${raw.size} 个逐字节一致）`);
  process.exit(0);
}

// 清理完再统计体积
const all = walk(PLUGIN);
const bytes = all.reduce((n, p) => n + fs.statSync(p).size, 0);
console.log(`✓ 生成 plugin/：${total} 个文件（${raw.size} 个 core 逐字节复制），${Math.round(bytes / 1024)} KB`);
if (stale.length) console.log(`  清理了 ${stale.length} 个过期文件`);
if (extra.length) console.log(`! ${extra.length} 个未登记文件留在 plugin/ 里：${extra.slice(0, 5).join(', ')}`);
