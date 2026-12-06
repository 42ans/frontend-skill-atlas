#!/usr/bin/env node
/**
 * plugin-test.mjs — 插件包的契约测试。没有 DSH 宿主也能跑。
 *
 * 为什么要有它：插件装进宿主进程后，出错的方式都很安静——技能名不合法会被跳过、
 * 正文路径写错模型点开的是空文件、`files` 白名单漏了 lib/ 就装了个空壳、
 * 目录表在 `get()` 里没被替换就变成一行字面量。这些都不会在「发布成功」时暴露。
 *
 * 查六件事：
 *   1. 模块导出符合 cordis 插件契约（name / inject / apply / Config），apply 真的注册了 provider 与工具；
 *   2. list() 只读 frontmatter、字段齐全、rank 是 bundled 级别、名字是 kebab-case，且**随配置变**；
 *   3. get() 把 `<!-- ATLAS:INDEX -->` 换成当前开关下的目录（关掉分区就少几行）；
 *   4. 正文里引用的 tables/、references/、scripts/ 路径**都真实存在**，且没有裸的仓库相对路径；
 *   5. 三个工具真能跑：brief 给出带出处的条目、lookup 能取到原文、check 能报命中与「只能人看」的条数；
 *   6. 打包面自洽：files 白名单盖住所有生成物、没有研究目录、体积在预算内。
 *
 * 用法：node tools/plugin-test.mjs
 * 退出码：有 error 即 1。
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const PLUGIN = path.join(ROOT, 'plugin');
const errors = [];
const notes = [];
const pass = [];
const ok = (m) => pass.push(m);
const fail = (m) => errors.push(m);
const note = (m) => notes.push(m);

const walk = (dir, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
};

if (!fs.existsSync(path.join(PLUGIN, 'package.json'))) {
  console.error('✗ plugin/ 还没生成（先跑 node tools/build-plugin.mjs）');
  process.exit(1);
}

// ---------- 1. 模块契约 ----------
const mod = await import(pathToFileURL(path.join(PLUGIN, 'lib/index.js')).href);
if (typeof mod.name !== 'string' || !mod.name) fail('lib/index.js 没有导出插件名 name');
if (!Array.isArray(mod.inject) || !mod.inject.includes('skills')) fail('lib/index.js 的 inject 必须包含 skills');
if (!Array.isArray(mod.inject) || !mod.inject.includes('tools')) fail('lib/index.js 的 inject 必须包含 tools');
if (typeof mod.apply !== 'function') fail('lib/index.js 没有导出 apply()');
if (!mod.Config) fail('lib/index.js 没有导出 Config（插件就没有可视化设置）');

// 配置字段必须**全部**是 `.volatile()`：DSH 设置页只投影 volatile 子树（`dsh-settings` 的
// `volatileForm`），漏一个字段就等于那个设置项在界面上不存在，而且不会报错。
// volatile 的代价是值是「稳定引用」，必须 `.get()`——直接读属性会拿到空对象，
// 于是开关静默失效。两条一起断言。
const unwrap = (value) => (value !== null && typeof value === 'object' && typeof value.get === 'function' ? value.get() : value);
try {
  const loose = Object.entries(mod.Config.dict ?? {})
    .filter(([, node]) => node.meta?.volatile !== true)
    .map(([key]) => key);
  if (loose.length) fail(`这些配置字段没有 .volatile()，设置页看不到也改不了：${loose.join(', ')}`);
  else ok('Config 每个字段都是 volatile（设置页投影得到）');

  const parsed = mod.Config({ modules: { ui: false }, partitions: { wcag: false }, defaultMax: 9 });
  if (unwrap(parsed?.modules)?.ui !== false) fail(`Config 把 modules.ui 解析丢了（得到 ${JSON.stringify(unwrap(parsed?.modules))}）——开关会失效`);
  else if (unwrap(parsed?.partitions)?.wcag !== false) fail(`Config 把 partitions.wcag 解析丢了（得到 ${JSON.stringify(unwrap(parsed?.partitions))}）`);
  else if (unwrap(parsed?.defaultMax) !== 9) fail(`Config 把 defaultMax 解析丢了（得到 ${JSON.stringify(unwrap(parsed?.defaultMax))}）`);
  else ok('Config 保住用户写的开关值（volatile 字段经 get() 取）');
} catch (e) {
  fail(`Config 解析失败：${e.message}`);
}

/** 假 ctx：只提供本插件用到的两个注册表，并把注册结果收下来。 */
function makeCtx() {
  const box = { providers: [], tools: [] };
  box.ctx = {
    skills: {
      registerProvider(factory) {
        box.providers.push(factory);
        return () => {};
      },
    },
    tools: {
      register(definition) {
        box.tools.push(definition);
        return () => {};
      },
    },
  };
  return box;
}

const box = makeCtx();
try {
  mod.apply(box.ctx, {});
} catch (e) {
  fail(`apply() 抛错：${e.message}`);
}
if (!box.providers.length) fail('apply() 没有调用 ctx.skills.registerProvider');
else ok('apply() 注册了 skill provider');
if (box.tools.length !== 3) fail(`apply() 应该注册 3 个工具，实际 ${box.tools.length} 个`);
else ok(`apply() 注册了 3 个工具：${box.tools.map((t) => t.name).join(' / ')}`);

const provider = box.providers[0] ? box.providers[0]() : null;
if (!provider) {
  console.error('✗ 拿不到 provider，后续检查跳过');
  process.exit(1);
}
if (provider.name === 'runtime') fail('provider 名不能用保留名 runtime');

// ---------- 2. list() ----------
const candidates = await provider.list();
if (!Array.isArray(candidates) || candidates.length === 0) fail('list() 没有返回任何技能');
const cand = candidates[0] ?? {};
for (const k of ['name', 'description', 'invocation', 'provider', 'source', 'resourceBase', 'rank', 'locator']) {
  if (cand[k] === undefined) fail(`候选缺字段 ${k}`);
}
for (const c of candidates) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(c.name || '')) fail(`技能名不是 kebab-case：${c.name}`);
  if (!c.description || c.description.length > 1024) fail(`${c.name} 的 description 缺失或超过 1024 字符`);
}
if (cand.rank !== 600) note(`rank = ${cand.rank}，不是 bundled 级别 600（用户自己的同名技能可能盖不住本包）`);
if (cand.resourceBase?.kind !== 'directory') fail('resourceBase 必须是 directory（tool-skill 用它解析相对路径）');
else if (path.resolve(cand.resourceBase.path) !== path.resolve(PLUGIN)) {
  fail(`resourceBase 指向 ${cand.resourceBase.path}，不是包根 ${PLUGIN}`);
}
const names = candidates.map((c) => c.name).sort();
ok(`list() 返回 ${candidates.length} 个技能：${names.join(' / ')}`);
if (!names.includes('frontend-design')) fail('缺少启动技能 frontend-design');

// ---------- 3. get()：目录必须按开关裁剪 ----------
const moduleSkills = candidates.filter((c) => c._module);
// 期望数量从 modules/*.json 现算：凡是「不是 planned 且挂了 skill」的模块，就该有一个导览技能。
// 写死 7 的时代结束于 perf-security 激活（2026-11-27）——这种「多开一个模块就静默失败」的断言，
// 值不值得维护取决于它是否跟着 store 走；这里让它跟着 store 走。
const expectedModuleSkills = fs.readdirSync(path.join(ROOT, 'modules'))
  .filter((f) => f.endsWith('.json') && f !== 'sources.json')
  .map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'modules', f), 'utf8')))
  .filter((m) => m.skill && m.status !== 'planned').length;
if (moduleSkills.length !== expectedModuleSkills) {
  fail(`应该有 ${expectedModuleSkills} 个模块导览技能（按 modules/*.json 现算），实际 ${moduleSkills.length} 个`);
}
for (const c of moduleSkills) {
  const file = path.join(PLUGIN, 'skills', c._dir, 'SKILL.md');
  const body = fs.readFileSync(file, 'utf8');
  if (!body.includes('<!-- ATLAS:INDEX -->')) fail(`skills/${c._dir}/SKILL.md 缺 <!-- ATLAS:INDEX --> 标记`);
}

const ui = candidates.find((c) => c._module === 'ui');
if (!ui) fail('找不到 ui 模块的导览技能');
else {
  const got = await provider.get(ui);
  const raw = fs.readFileSync(path.join(PLUGIN, 'skills', ui._dir, 'SKILL.md'), 'utf8').replace(/\r\n/g, '\n');
  if (got.content.includes('<!-- ATLAS:INDEX -->')) fail('get() 没有替换目录标记（模型会看到一行字面量）');
  else if (got.content === raw) fail('get() 返回的正文与 SKILL.md 相同（目录没插进去）');
  else ok('get() 把目录插进了技能正文');
  if (!/共 \d+ 条 · \d+ 个分区/.test(got.content)) fail('get() 的目录里没有「共 N 条 · M 个分区」的合计行');

  // 换一份配置：关掉两个分区，合计与行数都得变
  const box2 = makeCtx();
  mod.apply(box2.ctx, { partitions: { 'refactoring-ui': false, clreq: false } });
  const got2 = await (box2.providers[0]() ?? {}).get?.(ui);
  if (!got2) fail('关掉分区后 get() 拿不到内容');
  else {
    const n1 = Number((got.content.match(/共 (\d+) 条/) || [])[1]);
    const n2 = Number((got2.content.match(/共 (\d+) 条/) || [])[1]);
    if (!(n2 < n1)) fail(`关掉两个分区后合计没减少：${n1} → ${n2}`);
    else if (!/另有 2 个分区已卸载/.test(got2.content)) fail('关掉分区后目录没有写明「另有 N 个分区已卸载」');
    else ok(`目录随开关变：${n1} 条 → ${n2} 条（关掉 2 个分区）`);
  }

  // 关掉一个模块，它的技能必须从 list() 里消失（否则模型会打开一张空目录）
  const box3 = makeCtx();
  mod.apply(box3.ctx, { modules: { motion: false } });
  const list3 = await (box3.providers[0]() ?? {}).list?.();
  if (!list3) fail('关掉模块后 list() 失败');
  else if (list3.some((c) => c._module === 'motion')) fail('关掉 motion 模块后它的技能还在 list() 里');
  else if (list3.length !== candidates.length - 1) fail(`关掉 1 个模块后技能数应为 ${candidates.length - 1}，实际 ${list3.length}`);
  else ok('关掉模块后它的技能不再列出');
}

// ---------- 4. 正文里的路径 ----------
const placeholder = (p) => /[<*>]|…/.test(p);
for (const c of candidates) {
  const body = fs.readFileSync(path.join(PLUGIN, 'skills', c._dir, 'SKILL.md'), 'utf8');
  const refs = [...new Set([...body.matchAll(/(?:^|[\s`(])((?:tables|references|scripts)\/[^\s`)」』，。、]+)/g)].map((m) => m[1]))];
  const missing = refs.filter((p) => !placeholder(p) && !fs.existsSync(path.join(PLUGIN, p)) && !fs.existsSync(path.join(PLUGIN, 'skills', c._dir, p)));
  if (missing.length) fail(`skills/${c._dir}/SKILL.md 引用了不存在的路径：${missing.join(', ')}`);
  const bare = ['packs/', 'rules/', 'atlas/', 'dist/', 'tools/', 'core/'].filter((p) => new RegExp(`(^|[^\\w./-])${p.replace('/', '\\/')}`).test(body));
  if (bare.length) fail(`skills/${c._dir}/SKILL.md 里还有仓库相对的裸路径：${bare.join(', ')}`);
}
if (!errors.length) ok('技能正文里的路径都存在，且没有裸的仓库相对路径');

// 反向：references/ 下的每个顶层条目都得有地方提到（防止死料跟着发布）
const topEntries = fs.readdirSync(path.join(PLUGIN, 'references'));
const indexText = [
  ...candidates.map((c) => fs.readFileSync(path.join(PLUGIN, 'skills', c._dir, 'SKILL.md'), 'utf8')),
  fs.readFileSync(path.join(PLUGIN, 'references/llms.txt'), 'utf8'),
  fs.readFileSync(path.join(PLUGIN, 'README.md'), 'utf8'),
].join('\n');
const unmentioned = topEntries.filter((e) => {
  if (e === 'atoms.json' || e === 'cases' || e === 'llms.txt') return false; // 只有脚本/工具用，或它本身就是索引
  return !indexText.includes(`references/${e}`);
});
if (unmentioned.length) note(`references/ 下这些条目没被技能正文或 llms.txt 提到：${unmentioned.join(', ')}`);
else ok(`${topEntries.length} 个 references 顶层条目都被索引提到`);

// ---------- 5. 三个工具真能跑 ----------
const tool = (n) => box.tools.find((t) => t.name === n);
const call = async (n, args) => {
  const t = tool(n);
  if (!t) throw new Error(`没有工具 ${n}`);
  if (typeof t.execute !== 'function') throw new Error(`工具 ${n} 没有 execute`);
  return t.execute(args, { agent: null });
};
try {
  const b = await call('atlas_brief', { task: '做一个三档定价页，中文' });
  if (!b?.text) fail('atlas_brief 没有返回 text');
  else {
    const ids = [...b.text.matchAll(/\b[A-Z][A-Z0-9]+-[A-Z0-9-]+/g)].map((m) => m[1]);
    if (ids.length < 8) fail(`atlas_brief 只给了 ${ids.length} 条决定（应 ≥8）`);
    else if (!/（[a-z0-9-]+ .+）/.test(b.text)) fail('atlas_brief 的决定里没有出处');
    else ok(`atlas_brief 给出 ${ids.length} 条决定，每条带出处`);
    if (!/本库没有出处的部分|下一步/.test(b.text)) fail('atlas_brief 没有说「本库没有出处」或下一步');
  }
} catch (e) {
  fail(`atlas_brief 跑不起来：${e.message}`);
}
try {
  const l = await call('atlas_lookup', { ids: ['RU-CL-05'] });
  if (!l?.text) fail('atlas_lookup 没有返回 text');
  else if (!/\*\*断言\*\*/.test(l.text) || !/\*\*证据与边界\*\*/.test(l.text)) fail('atlas_lookup 没有返回断言或证据与边界');
  else ok('atlas_lookup 能取到原文（断言 + 证据与边界）');
} catch (e) {
  fail(`atlas_lookup 跑不起来：${e.message}`);
}
try {
  await call('atlas_lookup', { ids: ['RU-CL-05', 'RU-SP-03', 'RU-TY-02', 'RU-TY-03'] });
  fail('atlas_lookup 没有拒绝一次要 4 条（上限 3）');
} catch {
  ok('atlas_lookup 拒绝一次超过 3 条');
}
try {
  const c = await call('atlas_check', { code: '<style>p { color: #999999; background: #ffffff }</style><p>x</p>' });
  if (!c?.text) fail('atlas_check 没有返回 text');
  else {
    if (!/只能人看/.test(c.text)) fail('atlas_check 没有说明「还有多少条只能人看」');
    if (!/RU-CL-05/.test(c.text)) fail('atlas_check 没抓到内联样式里的低对比度');
    else ok('atlas_check 报出命中，并说明还有多少条只能人看');
  }
} catch (e) {
  fail(`atlas_check 跑不起来：${e.message}`);
}

// ---------- 5b. 配置闸门：关掉的模块/分区，工具必须拒绝 ----------
// 这是「表随开关裁剪」的另一半：表裁剪只是让模型不容易看见，**工具拒绝**才是权威。
// 模型完全可能记得一个关掉分区的 ID（上一轮读过），那时唯一挡住它的就是这里。
{
  const box2 = makeCtx();
  try {
    mod.apply(box2.ctx, { modules: { motion: false }, partitions: { wcag: false } });
  } catch (e) {
    fail(`带配置的 apply() 抛错：${e.message}`);
  }
  const call2 = (n, args) => {
    const t = box2.tools.find((x) => x.name === n);
    if (!t) throw new Error(`没有工具 ${n}`);
    return t.execute(args, { agent: null });
  };
  try {
    await call2('atlas_lookup', { ids: ['WCAG-01'] });
    fail('关掉 wcag 分区后 atlas_lookup 仍然返回了 WCAG-01（闸门失效）');
  } catch (e) {
    if (!/分区 wcag/.test(e.message)) fail(`关掉分区后的拒绝理由不对：「${e.message}」——应说明是分区关掉了`);
    else ok('关掉的分区，记得 ID 也查不到（工具是权威闸门）');
  }
  try {
    await call2('atlas_brief', { task: '做一个页面', module: 'motion' });
    fail('关掉 motion 模块后 atlas_brief 仍然按它作答（闸门失效）');
  } catch (e) {
    if (!/motion/.test(e.message)) fail(`关掉模块后的拒绝理由没提模块名：「${e.message}」`);
    else ok('关掉的模块，atlas_brief 拒绝作答并说明原因');
  }
  try {
    await call2('atlas_brief', { task: '做一个页面', module: 'i18n' });
    fail('计划中的模块 i18n 竟然能取到内容');
  } catch (e) {
    if (!/计划中/.test(e.message)) fail(`计划中模块的拒绝理由不对：「${e.message}」——应说明它还是计划中`);
    else ok('计划中的模块被拒绝，并说明「还没有条目」');
  }
}

// ---------- 6. 打包面 ----------
const pkg = JSON.parse(fs.readFileSync(path.join(PLUGIN, 'package.json'), 'utf8'));
const files = Array.isArray(pkg.files) ? pkg.files : [];
const covered = (rel) => files.some((f) => {
  const clean = f.replace(/\/$/, '');
  return rel === clean || rel.startsWith(`${clean}/`);
});
const all = walk(PLUGIN).map((p) => path.relative(PLUGIN, p).split(path.sep).join('/'));
const implicit = new Set(['package.json']);
const uncovered = all.filter((rel) => !implicit.has(rel) && !covered(rel));
if (uncovered.length) fail(`这些文件不在 files 白名单里，装出来会缺：${uncovered.slice(0, 6).join(', ')}${uncovered.length > 6 ? ` …共 ${uncovered.length} 个` : ''}`);
else ok(`${all.length} 个文件都被 files 白名单覆盖`);

const forbidden = all.filter((rel) => /(^|\/)(_inbox|_PILOT|extracts|sources|vendor|research)(\/|$)/.test(rel));
if (forbidden.length) fail(`插件里混进了内部研究材料：${forbidden.slice(0, 5).join(', ')}`);
else ok('插件里没有内部研究材料');

// 公开物里零本机信息（发布前自查是发布动作的一部分）：包内文本文件不许出现本机路径、
// Windows 用户名、npx 缓存哈希这类机器指纹。占位符（C:\path\to\…）不受影响。
// 用户名与目录名用拼接写，免得这个检查文件自己变成泄露源。
const LOCAL_LEAK = new RegExp([
  '[A-Za-z]:[\\\\/]Users[\\\\/]',
  'npm-cache',
  'DS' + 'Harness',
  '9104' + '7',
].join('|'), 'i');
const leaks = all.filter((rel) => {
  if (!/\.(?:md|mjs|js|json|ya?ml|svg|txt)$/i.test(rel)) return false;
  return LOCAL_LEAK.test(fs.readFileSync(path.join(PLUGIN, rel), 'utf8'));
});
if (leaks.length) fail(`包里有本机信息：${leaks.slice(0, 5).join(', ')}`);
else ok('包内文本文件没有本机路径、用户名或缓存指纹');

// 预算量的是「打包面有没有失控」，不是「内容该不该长」：模块化之后技能带上了 66 张分区表
// 与运行时 store，体积从 2.09 MB 长到 2.46 MB。留 3.0 MB 既容得下继续收条目与案例，
// 也拦得住误把页图、电子书或 vendor 快照打进包（那是几百 MB 级的跳变）。
//
// 2026-11-27 上调到 3.5 MB：14 本书入库后原子从 489 长到 647（+32%），包体从 2.46 → 3.01 MB，
// 这是**内容增长**而不是打包面失控（references/atlas 1.29 MB + atoms.json 0.38 MB 是每个原子
// 的两份表示，rules 0.44 MB 与 tells 0.32 MB 是工具要读的派生物）。判据不变：一旦出现
// 十 MB 级跳变，就说明有页图/电子书被误打进来——那仍然会被这条挡住。
//
// 2026-12 上调到 3.7 MB：加的是浏览器那一半（lib/client.js 25 KB，设置页）与品牌资源
// （assets/brand/*.svg 约 17 KB），合计约 43 KB，包体 3.49 → 3.53 MB。都是**代码**，不是内容。
const bytes = all.reduce((n, rel) => n + fs.statSync(path.join(PLUGIN, rel)).size, 0);
const MB = 3.7;
if (bytes > MB * 1024 * 1024) fail(`插件体积 ${(bytes / 1048576).toFixed(2)} MB，超过 ${MB} MB 预算（是不是把不该带的东西带上了）`);
else ok(`插件体积 ${(bytes / 1024).toFixed(0)} KB < ${MB} MB`);

for (const f of ['LICENSE', 'LICENSE-CONTENT', 'LICENSE.md', 'NOTICE']) {
  if (!fs.existsSync(path.join(PLUGIN, f))) fail(`插件里缺 ${f}`);
}
ok('法律文本齐（LICENSE / LICENSE-CONTENT / LICENSE.md / NOTICE）');

// ---------- 6b. 浏览器那一半（设置页与热更新的前提） ----------
// 这三件事任何一件不对，设置页都不会出现，而且宿主只在启动日志里说一句：
//   1. `dsh.client` + `exports["./client"]` 齐——模块图靠它们找到 bundle；
//   2. 构建期占位符全替换——漏一个就是浏览器里的 ReferenceError，整块插件静默消失；
//   3. 模块表与 modules/*.json 一致——页面上的开关不能和仓库说两套话。
const exportsField = pkg.exports ?? {};
const clientEntry = typeof exportsField['./client'] === 'string'
  ? exportsField['./client']
  : exportsField['./client']?.default;
const clientAbs = clientEntry ? path.join(PLUGIN, clientEntry) : null;
if (!clientEntry) fail('package.json 缺 exports["./client"]：dsh.client 会被宿主拒绝');
else if (!fs.existsSync(clientAbs)) fail(`exports["./client"] 指向的 ${clientEntry} 不存在`);
else ok(`exports["./client"] → ${clientEntry}`);

// 少这一条不会弄坏页面，但插件列表会静默退回显示 npm 包名——「名字不对」最容易在这里查出来。
const localeEntry = typeof exportsField['./locale/*.json'] === 'string'
  ? exportsField['./locale/*.json']
  : exportsField['./locale/*.json']?.default;
if (!localeEntry) fail('package.json 缺 exports["./locale/*.json"]：插件列表会退回显示 npm 包名');
else ok(`exports["./locale/*.json"] → ${localeEntry}`);

const zhMeta = JSON.parse(fs.readFileSync(path.join(PLUGIN, 'locale/zh.json'), 'utf8')).meta;
const enMeta = JSON.parse(fs.readFileSync(path.join(PLUGIN, 'locale/en.json'), 'utf8')).meta;
if (zhMeta?.title !== 'LLM 前端技能图鉴') fail(`locale/zh.json 的 meta.title 应为「LLM 前端技能图鉴」，实际是 ${JSON.stringify(zhMeta?.title)}`);
else ok('插件列表的中文名是「LLM 前端技能图鉴」');
if (!enMeta?.title || !zhMeta?.description || !enMeta?.description) fail('locale 里 meta.title / meta.description 不齐');
else ok('locale 里中英标题与描述齐全');

const clientManifest = pkg.dsh?.client;
if (!clientManifest) fail('package.json 缺 dsh.client：client 半不进模块图，设置页不会出现');
else if (clientManifest.platform !== 'web') fail(`dsh.client.platform 应为 web，实际是 ${clientManifest.platform}`);
else if (!Array.isArray(clientManifest.inject) || !clientManifest.inject.includes('@deepseek-ai/dsh-client-ui-settings')) {
  fail('dsh.client.inject 少了 @deepseek-ai/dsh-client-ui-settings（ctx.configForms 来自它）');
} else ok('dsh.client 声明齐（web / immediately / inject 含 ui-settings）');

if (clientAbs && fs.existsSync(clientAbs)) {
  const clientText = fs.readFileSync(clientAbs, 'utf8');
  if (/__ATLAS_[A-Z]+__/.test(clientText)) fail('lib/client.js 里还有没替换的 __ATLAS_*__ 占位符（浏览器里会 ReferenceError）');
  else ok('client 半的构建期常量都替换了');

  const registry = fs.readdirSync(path.join(ROOT, 'modules'))
    .filter((f) => f.endsWith('.json') && f !== 'sources.json')
    .map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'modules', f), 'utf8')))
    .filter((m) => typeof m.skill === 'string' && m.skill)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
    .map((m) => ({ id: m.id, title: m.title, skill: m.skill }));
  if (!clientText.includes(JSON.stringify(registry))) fail('client 半里的模块表与 modules/*.json 不一致——重跑 node tools/build-plugin.mjs');
  else ok(`client 半的模块表与 modules/*.json 一致（${registry.length} 个模块）`);

  if (!clientText.includes('42ANS Workshop')) fail('client 半里没有 42ANS WORKSHOP 的标识（assets/brand/logo-horizontal.svg 没进包？）');
  else ok('设置页里有 42ANS WORKSHOP 标识');

  if (!/window\.__ModuleLoader__\.load\(/.test(clientText)) fail('client 半没有 window.__ModuleLoader__.load 入口（打包格式不对）');
  else ok('client 半的入口格式是 __ModuleLoader__.load');
}

for (const f of ['assets/brand/logo-horizontal.svg', 'assets/brand/logo-horizontal-white.svg', 'assets/brand/logo-horizontal-banner.svg', 'assets/brand/logo-mark-solid.svg']) {
  if (!fs.existsSync(path.join(PLUGIN, f))) fail(`插件里缺品牌资源 ${f}`);
}
ok('品牌资源跟着包走（横版深/浅 + README 用的透明底横版 + 小尺寸实心）');

const pkgReadme = fs.readFileSync(path.join(PLUGIN, 'README.md'), 'utf8');
const BRAND_URL = 'https://raw.githubusercontent.com/42ans/frontend-skill-atlas/main/assets/brand/logo-horizontal-banner.svg';
if (!pkgReadme.startsWith(`![42ANS Workshop](${BRAND_URL})`)) fail('plugin/README.md 的品牌图不是 GitHub 绝对 URL——npm 页面上会显示成裂图');
else if (/\]\(\.\.?\/assets\/brand\//.test(pkgReadme)) fail('plugin/README.md 还留着相对路径的品牌图');
else ok('插件 README 的品牌图用 GitHub 绝对 URL（npm 页面不会裂图）');

// ---------- 输出 ----------
for (const p of pass) console.log(`✓ ${p}`);
for (const n of notes) console.log(`! ${n}`);
if (errors.length) {
  console.error(`\n✗ plugin-test：${errors.length} 个错误`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('\n✓ plugin-test 通过');
