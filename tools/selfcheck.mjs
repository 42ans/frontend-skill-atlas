#!/usr/bin/env node
/**
 * selfcheck.mjs — 复算「文档里声称的数字」与「跨文件必须一致的常量」。
 *
 * 为什么要有它：这个项目的信用建立在「可复算」上。原子有 lint 和 verify 管，
 * 但 README / HANDOFF / dist 里写的「369 条原子」「建议 161 / 约束 208」
 * 没有任何工具管——它们会悄悄过期，而读者分不清哪句还成立。
 * 这条工具把那些句子变成断言：数字对不上就 red。
 *
 * 只管「能机器判定」的：
 *   - 条数、域数、页数、笔记数、pack 条数、技能数、P1/P2 分布；
 *   - lint 与 build 两份 L3_BUDGET 是否一致（HANDOFF 决策 1 要求两处相同）；
 *   - pack frontmatter 的 `atoms:` 是否等于正文实际引用的 ID 去重数。
 * 不管「该不该存在」——那需要人。
 *
 * 用法：node tools/selfcheck.mjs
 * 退出码：有 error 即 1；只有 note 即 0。
 */
import fs from 'node:fs';
import path from 'node:path';

import { plan } from './gates.mjs';
import { loadStore, resolveLayout } from '../core/store.mjs';
import { atomsIn, isReady, partitionsIn } from '../core/select.mjs';

const ROOT = process.cwd();
const walk = (dir, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
};
const fm = (t, k) => (t.match(new RegExp(`^${k}:\\s*(.+)$`, 'm')) || [])[1]?.trim() ?? '';
const num = (s) => Number(String(s).replace(/[,，_\s]/g, ''));

// ---------- 事实：原子 ----------
const atomFiles = walk(path.join(ROOT, 'atlas'))
  .filter((p) => p.endsWith('.md') && !p.includes('_inbox') && !path.basename(p).startsWith('_'));

const atoms = atomFiles.map((f) => {
  const t = fs.readFileSync(f, 'utf8');
  return {
    id: fm(t, 'id'),
    domain: fm(t, 'domain'),
    stance: fm(t, 'stance'),
    severity: fm(t, 'severity'),
    status: fm(t, 'status'),
    review: fm(t, 'review'),
    file: path.relative(ROOT, f),
    text: t,
  };
});

const count = { total: atoms.length };
const byStance = {};
const byDomain = {};
const bySeverity = {};
for (const a of atoms) {
  byStance[a.stance] = (byStance[a.stance] || 0) + 1;
  byDomain[a.domain] = (byDomain[a.domain] || 0) + 1;
  if (a.severity) bySeverity[a.severity] = (bySeverity[a.severity] || 0) + 1;
}
const domainCount = Object.keys(byDomain).length;
const suggestion = byStance.suggestion || 0;
const constraint = byStance.constraint || 0;
const p0 = bySeverity.P0 || 0;
const p1 = bySeverity.P1 || 0;
const p2 = bySeverity.P2 || 0;

// ---------- 事实：来源（页 / 笔记） ----------
let pages = 0;
let notes = 0;
let sourceCount = 0;
for (const slug of fs.existsSync(path.join(ROOT, 'extracts')) ? fs.readdirSync(path.join(ROOT, 'extracts')) : []) {
  const pagesF = path.join(ROOT, 'extracts', slug, 'text', 'pages.jsonl');
  if (!fs.existsSync(pagesF)) continue;
  sourceCount++;
  pages += fs.readFileSync(pagesF, 'utf8').split('\n').filter(Boolean).length;
  const nd = path.join(ROOT, 'extracts', slug, 'notes');
  if (fs.existsSync(nd)) {
    for (const f of fs.readdirSync(nd).filter((x) => x.endsWith('.jsonl'))) {
      notes += fs.readFileSync(path.join(nd, f), 'utf8').split('\n').filter(Boolean).length;
    }
  }
}

// ---------- 事实：pack / 技能 ----------
const packDir = path.join(ROOT, 'packs');
const packs = fs.existsSync(packDir)
  ? fs.readdirSync(packDir).filter((f) => f.endsWith('.md')).map((f) => {
    const t = fs.readFileSync(path.join(packDir, f), 'utf8');
    // ID 可能是三段：RU-ST-01、RU-LY-03；也可能两段：IDP-14、DS-04
    const ids = [...new Set([...t.matchAll(/`([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-\d+)`/g)].map((m) => m[1]))];
    return { name: f.replace(/\.md$/, ''), declared: num(fm(t, 'atoms') || 'NaN'), refs: ids.length };
  })
  : [];
const packByName = Object.fromEntries(packs.map((p) => [p.name, p]));
const skillCount = fs.existsSync(path.join(ROOT, 'skills'))
  ? fs.readdirSync(path.join(ROOT, 'skills'), { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(ROOT, 'skills', e.name, 'SKILL.md'))).length
  : 0;

// ---------- 检查 ----------
const findings = [];
const ok = (what, detail) => findings.push({ level: 'ok', what, detail });
const bad = (what, detail) => findings.push({ level: 'error', what, detail });
const note = (what, detail) => findings.push({ level: 'note', what, detail });

// 每条断言：在某个文件里逐个匹配，值必须等于 expect
function claim(file, what, re, expect) {
  const abs = path.join(ROOT, file);
  if (!fs.existsSync(abs)) return;
  const lines = fs.readFileSync(abs, 'utf8').split('\n');
  let hits = 0;
  let bads = 0;
  lines.forEach((line, i) => {
    for (const m of line.matchAll(re)) {
      hits++;
      const got = m.slice(1).map((g) => num(g));
      const exp = [].concat(expect());
      const same = got.length === exp.length && got.every((v, k) => v === exp[k]);
      const where = `${file}:${i + 1}  「${m[0].trim()}」`;
      if (!same) { bads++; bad(what, `${where} → 应为 ${exp.join(' / ')}`); }
    }
  });
  if (!hits) note(what, `${file} 里没找到这条断言（格式变了？）`);
  else if (!bads) ok(what, `${file} 全对（${hits} 处）`);
}

claim('README.md', '原子总数', /(\d+)\s*条原子/g, () => count.total);
claim('README.md', '建议/约束条数', /建议\s*(\d+)\s*\/\s*约束\s*(\d+)/g, () => [suggestion, constraint]);
claim('README.md', '域数', /(\d+)\s*个域/g, () => domainCount);
claim('README.md', '总页数', /([\d,]+)\s*页/g, () => [pages]);
claim('README.md', '笔记数', /([\d,]+)\s*条笔记/g, () => [notes]);
// 2026-11-27：README 的措辞从「N 本书」改成「N 个登记来源（…）：M 份有逐页文本」——
// 两个数不是一回事：登记来源是 modules/sources.json 的全部条目，有文本的才进 extracts/。
// 旧正则 /(\d+)\s*本书/ 从此一条也匹配不到，selfcheck 只剩一条 note（断言静默失效）。
// 现在分开断言，各比各的；措辞再变就该报 note，而不是悄悄不比。
const registryCount = Object.keys(JSON.parse(fs.readFileSync(path.join(ROOT, 'modules', 'sources.json'), 'utf8'))).length;
claim('README.md', '登记来源数', /(\d+)\s*个登记来源/g, () => [registryCount]);
claim('README.md', '有文本来源数', /(\d+)\s*份有逐页文本/g, () => [sourceCount]);
claim('README.md', '手写 pack 数', /(\d+)\s*个手写 pack/g, () => [packs.length]);
claim('README.md', '技能数', /(\d+)\s*个技能/g, () => [skillCount]);
claim('README.md', 'verify-atoms 闸门', /verify-atoms\s*`?\s*(\d+)\s*\/\s*(\d+)/g, () => [count.total, count.total]);

claim('docs/research/HANDOFF.md', '原子总数', /(\d+)\s*条原子/g, () => count.total);
claim('docs/research/HANDOFF.md', '建议/约束条数', /建议\s*(\d+)\s*\/\s*约束\s*(\d+)/g, () => [suggestion, constraint]);
claim('docs/research/HANDOFF.md', '总页数', /([\d,]+)\s*页/g, () => [pages]);
claim('docs/research/HANDOFF.md', '笔记数', /([\d,]+)\s*笔记/g, () => [notes]);
// STATE §2 的现状表是「当前值」，不是历史快照——它的页数曾停在 4,481（真实 6,797），
// 因为没有闸门量过。只认以 `| 资料 |` 开头的那一行，免得撞上 §6 起的历史数字。
claim('docs/research/STATE.md', 'STATE 资料页数/笔记数', /^\|\s*资料\s*\|[^|]*?([\d,]+)\s*页\s*\/\s*([\d,]+)\s*条笔记/g, () => [pages, notes]);

claim('dist/llms.txt', '原子总数', /(\d+)\s*条已溯源/g, () => count.total);
claim('dist/AGENTS.md', '建议条数', /共有\s*\*\*(\d+)\s*条\*\*建议/g, () => [suggestion]);

claim('dist/AGENTS.md', 'P1 约束数', /\*\*(\d+)\s*条 P1\*\*/g, () => [p1]);
claim('dist/AGENTS.md', 'P2 约束数', /\*\*(\d+)\s*条 P2\*\*/g, () => [p2]);

// ---------- 模块条数：README 与 modules/*.json + atlas 必须对得上 ----------
// 模块这一层是 2026-11-15 重构加进来的。它的条数没有天然闸门：域改了、文件搬了、
// README 里的数字不会自己跟上。这里把「相加等于总数」与「逐个对得上」两件事都变成断言。
{
  const mods = fs.readdirSync(path.join(ROOT, 'modules'))
    .filter((f) => f.endsWith('.json') && f !== 'sources.json')
    .map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'modules', f), 'utf8')))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  const per = new Map(mods.map((m) => [m.id, atoms.filter((a) => (m.domains ?? []).includes(a.domain)).length]));
  const sum = [...per.values()].reduce((a, b) => a + b, 0);
  if (sum !== count.total) bad('模块条数', `各模块相加 ${sum} ≠ 原子总数 ${count.total}（有原子没被任何模块认领，或域重复认领）`);
  else ok('模块条数', `${mods.filter((m) => m.status !== 'planned').length} 个就绪模块相加 = ${sum}`);

  // tools 域（2026-12-01 开张）：来源是官方文档，版本化严重——每个原子必须写清
  // framework@version 与 snapshot 日期，否则下次没人知道这条是对着哪一版写的。
  {
    const toolAtoms = atoms.filter((a) => a.domain === 'tools');
    const bads = [];
    for (const a of toolAtoms) {
      const fw = fm(a.text, 'framework');
      const sn = (fm(a.text, 'snapshot') || '').replace(/^["']|["']$/g, '');
      if (!fw) bads.push(`${a.id} 缺 framework`);
      else if (!/@/.test(fw)) bads.push(`${a.id} 的 framework「${fw}」没写 @version`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(sn)) bads.push(`${a.id} 缺 snapshot 日期（YYYY-MM-DD）`);
    }
    if (bads.length) bad('tools 版本标注', bads.join('；'));
    else ok('tools 版本标注', `${toolAtoms.length} 条都带 framework@version 与 snapshot 日期`);
  }

  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  const line = readme.split('\n').find((l) => /`ui`\s+\d+/.test(l) && l.includes('计划中'));
  if (!line) note('README 模块条数', '没找到「N 个模块 + M 个计划中：`ui` N / …」那一行（格式变了？）');
  else {
    const bads = [];
    for (const m of mods.filter((x) => x.status !== 'planned')) {
      const mm = line.match(new RegExp(`\`${m.id}\`\\s*(\\d+)`));
      if (!mm) bads.push(`${m.id} 没写`);
      else if (Number(mm[1]) !== per.get(m.id)) bads.push(`${m.id} 写 ${mm[1]}，实际 ${per.get(m.id)}`);
    }
    if (bads.length) bad('README 模块条数', bads.join('；'));
    else ok('README 模块条数', `${mods.filter((m) => m.status !== 'planned').length} 个模块条数与 atlas 一致`);
  }
}

// ---------- 模块/分区表：modularization.md §2.1 §2.2 必须等于 store ----------
// 2026-11-15 的审计发现：§2.2 那张「分区数 + 主要分区（原子数）」表整体是**域抽查之前**的口径，
// 7 行里 6 行错（ui 写 14 个分区实际 15、copy 写 24 实际 23、a11y 写 8 实际 7、跨模块来源写 9 本实际 10 本…）。
// 这张表是「两级结构」的定量说明，读它的人会拿它当事实，所以让它跟着 store 走，而不是跟着记忆走。
{
  const doc = path.join(ROOT, 'docs', 'architecture', 'modularization.md');
  if (!fs.existsSync(doc)) note('模块表', 'modularization.md 不存在');
  else {
    const text = fs.readFileSync(doc, 'utf8');
    const store = loadStore(resolveLayout([ROOT]));
    const bads = [];

    // §2.1：| # | 模块 | `id` | 原子数 | 状态 | 说明 |
    for (const m of store.modules) {
      const row = text.split('\n').find((l) => /^\|\s*\d+\s*\|/.test(l) && l.includes('`' + m.id + '`'));
      if (!row) { bads.push(`§2.1 缺 ${m.id} 这一行`); continue; }
      const cells = row.split('|').map((c) => c.trim());
      const written = Number(cells[4]);
      const want = isReady(m) ? atomsIn(store, m.id).length : 0;
      if (written !== want) bads.push(`§2.1 ${m.id} 写 ${written} 条，实际 ${want}`);
      if (cells[5] !== m.status) bads.push(`§2.1 ${m.id} 状态写「${cells[5]}」，modules/ 里是「${m.status}」`);
    }

    // §2.2：| `id` | 分区数 | 主要分区（原子数） |
    const multi = new Map();
    for (const m of store.modules) {
      if (!isReady(m)) continue;
      const real = partitionsIn(store, m.id);
      for (const p of real) {
        if (!multi.has(p.slug)) multi.set(p.slug, []);
        multi.get(p.slug).push(m.id);
      }
      const row = text.split('\n').find((l) => l.startsWith('| `' + m.id + '` |'));
      if (!row) { bads.push(`§2.2 缺 ${m.id} 这一行`); continue; }
      const cells = row.split('|').map((c) => c.trim());
      const writtenCount = Number(cells[2]);
      if (writtenCount !== real.length) bads.push(`§2.2 ${m.id} 写 ${writtenCount} 个分区，实际 ${real.length}`);
      const byslug = new Map(real.map((p) => [p.slug, p.count]));
      const listed = new Set();
      for (const mm of cells[3].matchAll(/([a-z][a-z0-9-]+)\s+(\d+)/g)) {
        const [, slug, n] = mm;
        if (!byslug.has(slug)) { bads.push(`§2.2 ${m.id} 列了 ${slug}，但这一模块里没有这个分区`); continue; }
        listed.add(slug);
        if (Number(n) !== byslug.get(slug)) bads.push(`§2.2 ${m.id}/${slug} 写 ${n} 条，实际 ${byslug.get(slug)}`);
      }
      const rest = real.filter((p) => !listed.has(p.slug));
      if (rest.length && !/其余\s*\d+\s*本/.test(cells[3])) {
        bads.push(`§2.2 ${m.id} 漏列 ${rest.map((p) => `${p.slug} ${p.count}`).join(' / ')}（要么列出，要么写「其余 N 本」）`);
      }
    }

    // §2.2 的「跨模块重复的来源（N 本）」
    const cross = [...multi.values()].filter((ms) => ms.length > 1).length;
    const m = text.match(/跨模块重复的来源（(\d+)\s*本）/);
    if (!m) bads.push('§2.2 找不到「跨模块重复的来源（N 本）」这句');
    else if (Number(m[1]) !== cross) bads.push(`§2.2 写跨模块来源 ${m[1]} 本，实际 ${cross} 本`);

    if (bads.length) for (const b of bads) bad('模块表', b);
    else ok('模块表', `§2.1 的 11 行与 §2.2 的 ${store.modules.filter(isReady).length} 行分区全部等于 store（跨模块来源 ${cross} 本）`);
  }
}

// ---------- 闸门数：文档里写的「N 道」必须等于 gates.mjs 实际会跑的步数 ----------
// 这个数字漂过不止一次（十一道 → 十道 → 十五步）。它一错，读者就以为少跑的那几道不存在。
// `plan()` 是纯函数，import 它不会执行任何命令。
{
  const verify = plan().length;
  const withFix = plan({ fix: true }).length;
  const withBrowser = plan({ browser: true }).length;
  claim('README.md', 'README 闸门数', /跑完\s*(\d+)\s*道/g, () => [verify]);
  claim('README.md', 'README --fix 步数', /共\s*(\d+)\s*步/g, () => [withFix]);
  claim('README.md', 'README --browser 闸门数', /共\s*(\d+)\s*道/g, () => [withBrowser]);
  claim('docs/research/HANDOFF.md', 'HANDOFF 闸门数', /这\s*(\d+)\s*道/g, () => [verify]);
  claim('docs/research/HANDOFF.md', 'HANDOFF --fix 步数', /共\s*(\d+)\s*步/g, () => [withFix]);
  claim('docs/architecture/release.md', 'release 闸门数', /再跑\s*(\d+)\s*道/g, () => [verify]);
}

// pack 自称条数 vs 实际引用条数（README 里逐包的「N 条」）
{
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  for (const m of readme.matchAll(/`([a-z0-9-]+)`（(\d+)\s*条/g)) {
    const [, name, n] = m;
    const p = packByName[name];
    if (!p) { note(`pack:${name}`, `README 提到这个包，但 packs/ 里没有同名文件`); continue; }
    if (num(n) !== p.refs) bad(`pack:${name} 引用数`, `README 写 ${n} 条，正文实际去重引用 ${p.refs} 条`);
    else if (p.declared !== p.refs) bad(`pack:${name} frontmatter`, `atoms: ${p.declared}，正文实际 ${p.refs}`);
    else ok(`pack:${name}`, `${p.refs} 条，三处一致`);
  }
  for (const p of packs) {
    if (p.declared !== p.refs) bad(`pack:${p.name} frontmatter`, `atoms: ${p.declared}，正文实际 ${p.refs}`);
  }
}

// 技能正文里自称的包条数：SKILL.md 是模型最先读到的东西，数字错了会把路由指歪。
// 这里只在仓库 skills/ 与 dist/skills/ 上查；plugin/ 是它的生成物，由 build-plugin --check 管。
{
  const skillFiles = [path.join(ROOT, 'skills'), path.join(ROOT, 'dist', 'skills')]
    .flatMap((d) => walk(d))
    .filter((p) => p.endsWith('SKILL.md'));
  let checked = 0;
  const wrong = [];
  for (const f of skillFiles) {
    const t = fs.readFileSync(f, 'utf8');
    for (const m of t.matchAll(/packs\/([a-z0-9-]+)\.md`（(\d+)\s*条/g)) {
      const [, name, n] = m;
      const p = packByName[name];
      if (!p) continue; // 不是手写 pack（例如自动域包），换口径再说
      checked++;
      if (num(n) !== p.refs) wrong.push(`${path.relative(ROOT, f)} 写 ${name} ${n} 条，实际 ${p.refs} 条`);
    }
  }
  if (wrong.length) for (const w of wrong) bad('技能正文的包条数', w);
  else if (checked) ok('技能正文的包条数', `${checked} 处与 pack 实际引用数一致`);
}

// 启动技能的模块路由表 vs modules/*.json：这张表决定模型装哪个技能，是整条路由链的第一跳。
// 它是手写的，模块状态一改（就绪 / 计划中 / 改域名 / 换 skill 名）它不会自己跟上，
// 而错的路由不会报错——只会让模型装错技能，或者去装一个根本没有的技能目录。
{
  const modsPath = path.join(ROOT, 'modules');
  const mods = fs.readdirSync(modsPath)
    .filter((f) => f.endsWith('.json') && f !== 'sources.json')
    .map((f) => JSON.parse(fs.readFileSync(path.join(modsPath, f), 'utf8')))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  const ready = mods.filter((m) => m.status !== 'planned');
  const planned = mods.filter((m) => m.status === 'planned');

  const entryFiles = [path.join(ROOT, 'skills', 'frontend-design', 'SKILL.md')]
    .concat([path.join(ROOT, 'dist', 'skills', 'frontend-design', 'SKILL.md')].filter((p) => fs.existsSync(p)));
  for (const f of entryFiles) {
    if (!fs.existsSync(f)) { bad('启动技能路由表', `${path.relative(ROOT, f)} 不存在`); continue; }
    const t = fs.readFileSync(f, 'utf8');
    const where = path.relative(ROOT, f);
    const bads = [];
    // 每个就绪模块的 skill 必须在路由表里出现一次；每个 plan 中的 skill 一个都不许出现
    for (const m of ready) if (!t.includes('`' + m.skill + '`')) bads.push(`缺 ${m.id} → ${m.skill}`);
    for (const m of planned) if (t.includes('`' + m.skill + '`')) bads.push(`计划中的 ${m.id}（${m.skill}）不该出现在路由表`);
    // 「N 个导览技能」这句：N 只能是就绪模块数
    for (const m of t.matchAll(/(\d+)\s*个导览技能/g)) {
      if (Number(m[1]) !== ready.length) bads.push(`写「${m[1]} 个导览技能」，就绪模块实为 ${ready.length}`);
    }
    // 提到的每个技能名都得有对应的技能目录，否则模型会去找一个不存在的技能
    for (const m of t.matchAll(/`([a-z][a-z0-9-]+)`/g)) {
      const name = m[1];
      if (!mods.some((x) => x.skill === name)) continue; // 不是模块技能（例如 frontend-design 自己）
      if (!fs.existsSync(path.join(ROOT, 'skills', name, 'SKILL.md'))) bads.push(`提到 ${name}，但 skills/${name}/SKILL.md 不存在`);
    }
    if (bads.length) bad('启动技能路由表', `${where}：${bads.join('；')}`);
    else ok('启动技能路由表', `${where} 列出 ${ready.length} 个就绪模块技能，未列 ${planned.length} 个计划中`);
  }
}

// 发布包自洽：bundle 声明要指向真实 patch，files 白名单要盖住 references/
{
  const p = path.join(ROOT, 'plugin', 'package.json');
  if (!fs.existsSync(p)) {
    note('插件包', 'plugin/package.json 不存在——本库还没打包成 DSH 插件');
  } else {
    const j = JSON.parse(fs.readFileSync(p, 'utf8'));
    const patch = j.dsh?.bundle?.patch;
    if (!patch) bad('插件包', 'package.json 缺 dsh.bundle.patch（DSH 不会把它当 bundle 加载）');
    else if (!fs.existsSync(path.join(ROOT, 'plugin', patch))) bad('插件包', `dsh.bundle.patch 指向的 ${patch} 不存在`);
    else ok('插件包', `bundle patch = ${patch}`);
    const files = Array.isArray(j.files) ? j.files : [];
    const need = ['references/', 'skills/', 'scripts/'];
    const miss = need.filter((n) => !files.some((f) => f === n || f === n.replace(/\/$/, '') || f.startsWith(n)));
    if (miss.length) bad('插件包', `files 白名单缺 ${miss.join(' / ')}——装出来的技能会没有正文`);
    else ok('插件包', 'files 白名单盖住 references/ skills/ scripts/');
  }
}

// 插件对外的「一句话简介」里自称的原子总数。
// 2026-11-15 加这条的原因：`plugin/package.json` 与两份 locale 的 description 一直写着「407 条」，
// 而真实是 456——它们都是手写文件（build-plugin 不碰），十道闸门没有一道量过它们。
// 装进 profile 后，模型与用户在插件列表里看到的第一句话就是这个数字。
{
  const claims = [];
  const pkg = path.join(ROOT, 'plugin', 'package.json');
  if (fs.existsSync(pkg)) {
    const j = JSON.parse(fs.readFileSync(pkg, 'utf8'));
    if (typeof j.description === 'string') claims.push(['plugin/package.json', j.description]);
  }
  const locDir = path.join(ROOT, 'plugin', 'locale');
  if (fs.existsSync(locDir)) {
    for (const f of fs.readdirSync(locDir).filter((n) => n.endsWith('.json'))) {
      try {
        const j = JSON.parse(fs.readFileSync(path.join(locDir, f), 'utf8'));
        const d = j?.meta?.description;
        if (typeof d === 'string') claims.push([`plugin/locale/${f}`, d]);
      } catch (e) {
        bad('插件简介', `plugin/locale/${f} 不是合法 JSON：${e.message}`);
      }
    }
  }
  const wrong = [];
  let hits = 0;
  for (const [where, text] of claims) {
    for (const m of text.matchAll(/(\d+)\s*(?:条|sourced entries)/g)) {
      hits++;
      if (num(m[1]) !== count.total) wrong.push(`${where} 写 ${m[1]} 条，实际 ${count.total}`);
    }
  }
  if (wrong.length) for (const w of wrong) bad('插件简介', w);
  else if (!hits) note('插件简介', '插件简介里没找到「N 条 / N sourced entries」（改写了？）');
  else ok('插件简介', `${hits} 处与原子总数一致`);
}

// ---------- 版本号：CHANGELOG 顶条、release.md、modularization.md 必须与 package.json 一致 ----------
// release.md 曾經写着「version 0.2.0」而包已经 0.3.0——版本号是最容易各说各的的一个数字。
{
  const pkgPath = path.join(ROOT, 'plugin', 'package.json');
  if (!fs.existsSync(pkgPath)) note('版本号', 'plugin/package.json 不存在');
  else {
    const version = JSON.parse(fs.readFileSync(pkgPath, 'utf8')).version;
    const bads = [];
    const changelog = fs.readFileSync(path.join(ROOT, 'CHANGELOG.md'), 'utf8');
    const top = changelog.split('\n').find((l) => /^##\s*\[/.test(l));
    if (!top) bads.push('CHANGELOG 里没有 `## [x.y.z]` 条目');
    else if (!top.includes(`[${version}]`)) bads.push(`CHANGELOG 顶条是「${top.trim()}」，package.json 是 ${version}`);
    for (const [file, re] of [
      ['docs/architecture/release.md', /`version\s*([0-9]+\.[0-9]+\.[0-9]+)/g],
      ['docs/architecture/modularization.md', /升\s*\*\*([0-9]+\.[0-9]+\.[0-9]+)\*\*/g],
    ]) {
      const abs = path.join(ROOT, file);
      if (!fs.existsSync(abs)) continue;
      for (const m of fs.readFileSync(abs, 'utf8').matchAll(re)) {
        if (m[1] !== version) bads.push(`${file} 写 ${m[1]}，package.json 是 ${version}`);
      }
    }
    if (bads.length) for (const b of bads) bad('版本号', b);
    else ok('版本号', `${version} 在 CHANGELOG / release.md / modularization.md 三处一致`);
  }
}

// dist 的 token 预算不能只靠 build 打印；README 转述的数字一样会过期
{
  const approx = (s) => {
    const cjk = (s.match(/[\u3000-\u9fff\uff00-\uffef]/g) || []).length;
    return Math.ceil(cjk + (s.length - cjk) / 4);
  };
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  const pairs = [
    ['AGENTS.md tokens', /`dist\/AGENTS\.md`（≈(\d+) tokens/, path.join(ROOT, 'dist/AGENTS.md')],
    ['llms.txt tokens', /`dist\/llms\.txt`（≈(\d+)/, path.join(ROOT, 'dist/llms.txt')],
  ];
  for (const [what, re, file] of pairs) {
    const m = readme.match(re);
    if (!m) { note(what, 'README 里没找到这条自称（格式变了？）'); continue; }
    if (!fs.existsSync(file)) { note(what, `缺少 ${path.relative(ROOT, file)}`); continue; }
    const real = approx(fs.readFileSync(file, 'utf8'));
    if (num(m[1]) !== real) bad(what, `README 写 ≈${m[1]}，实际 ≈${real}`);
    else ok(what, `≈${real}`);
  }
}

// ---------- 跨文件常量：L3_BUDGET ----------
{
  const grab = (file) => {
    const t = fs.readFileSync(path.join(ROOT, file), 'utf8');
    const m = t.match(/const L3_BUDGET\s*=\s*(\{[^}]*\})/);
    return m ? m[1].replace(/\s+/g, '') : null;
  };
  const a = grab('tools/lint-atlas.mjs');
  const b = grab('tools/build-atlas.mjs');
  if (!a || !b) bad('L3_BUDGET', '在两个工具里没找到同名常量（改名了？）');
  else if (a !== b) bad('L3_BUDGET', `lint 与 build 不一致：\n    lint  ${a}\n    build ${b}`);
  else ok('L3_BUDGET', `两处一致：${a}`);
}

// ---------- lint 检查项口径 ----------
{
  const t = fs.readFileSync(path.join(ROOT, 'tools/lint-atlas.mjs'), 'utf8');
  const codes = [...new Set([...t.matchAll(/'A(\d+)'/g)].map((m) => m[1]))];
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  const m = readme.match(/lint-atlas（(\d+)\s*项检查）/);
  if (m) {
    if (num(m[1]) !== codes.length) {
      note('lint 检查项口径', `README 写 ${m[1]} 项，脚本里 A 编号有 ${codes.length} 个（A${codes.join('/A')}）；若「项」指别的口径，请改 README 或给检查项编号`);
    } else ok('lint 检查项口径', `${codes.length} 项`);
  }
}

// ---------- 吸纳闸门：每个 ref 都得有许可判定 ----------
// docs/research/upstream-licenses.md 由 tools/vendor-licenses.mjs 生成。
// 「仅可借鉴思想」的来源连原文都不能引——引了就是侵权风险，不是风格问题。
{
  const doc = path.join(ROOT, 'docs/research/upstream-licenses.md');
  if (!fs.existsSync(doc)) {
    note('上游许可', 'docs/research/upstream-licenses.md 不存在（跑 node tools/vendor-licenses.mjs）');
  } else {
    const verdicts = new Map();
    for (const line of fs.readFileSync(doc, 'utf8').split('\n')) {
      const m = line.match(/^\|\s*`([^`]+)`\s*\|[^|]*\|[^|]*\|\s*([^|]+?)\s*\|/);
      if (m) verdicts.set(m[1], m[2].trim());
    }
    const refs = new Set();
    for (const a of atoms) {
      const fmEnd = a.text.indexOf('\n---', 3);
      const fm = fmEnd > 0 ? a.text.slice(0, fmEnd) : a.text;
      for (const seg of fm.split(/-\s*ref:\s*/).slice(1)) {
        const ref = (seg.match(/^(\S+)/) || [])[1];
        if (ref) refs.add(ref);
      }
    }
    const missing = [...refs].filter((r) => !verdicts.has(r));
    if (missing.length) bad('上游许可', `${missing.length} 个被引用的 ref 没有许可判定：${missing.join(', ')}`);
    else ok('上游许可', `${refs.size} 个 ref 都有判定（表内共 ${verdicts.size} 条上游）`);

    const violations = [];
    for (const a of atoms) {
      const fmEnd = a.text.indexOf('\n---', 3);
      const fm = fmEnd > 0 ? a.text.slice(0, fmEnd) : a.text;
      for (const seg of fm.split(/-\s*ref:\s*/).slice(1)) {
        const ref = (seg.match(/^(\S+)/) || [])[1];
        if (ref && verdicts.get(ref) === '仅可借鉴思想' && /relation:\s*quote/.test(seg)) {
          violations.push(`${a.id} ← ${ref}`);
        }
      }
    }
    if (violations.length) bad('引用了不能引的来源', `${violations.length} 处（判定为「仅可借鉴思想」却带 relation: quote）：${violations.slice(0, 5).join(' / ')}`);
    else ok('引文许可', '没有引用「仅可借鉴思想」来源的引文');
  }
}

// ---------- 可脚本化的「自称」与「实现」 ----------
{
  const scanT = fs.readFileSync(path.join(ROOT, 'core', 'scan', 'scan.mjs'), 'utf8');
  const impl = new Set([...scanT.matchAll(/push\([^,]*,\s*'([A-Z][^']*)'/g)].map((m) => m[1]));
  // 规则分两处：core/scan/scan.mjs 的内联字面量，与 core/scan/rules/*.mjs 里登记的模块。
  // 只认前者会把「按域拆出去的 85 条」当成不存在。
  const rulesDir = path.join(ROOT, 'core', 'scan', 'rules');
  if (fs.existsSync(rulesDir)) {
    for (const f of fs.readdirSync(rulesDir).filter((x) => x.endsWith('.mjs'))) {
      const src = fs.readFileSync(path.join(rulesDir, f), 'utf8');
      for (const m of src.matchAll(/\bid:\s*'([A-Z][A-Z0-9]+-[A-Z0-9-]+)'/g)) impl.add(m[1]);
    }
  }
  const scanner = atoms.filter((a) => /^detect:\s*scanner/m.test(a.text));
  const ghost = [...impl].filter((id) => !atoms.some((a) => a.id === id));
  if (ghost.length) bad('扫描器引用', `scan.mjs 判定的 ID 在 atlas 里不存在：${ghost.join(' / ')}`);
  else ok('扫描器引用', `${impl.size} 条 ID 都真实存在`);
  // 现在的要求是「scanner 一条都不许悬空」：还差就报 error，不再降级成 note
  const gap = scanner.filter((a) => !impl.has(a.id)).map((a) => a.id);
  if (gap.length) bad('可脚本化存量', `${scanner.length} 条标 detect: scanner，只有 ${scanner.length - gap.length} 条有检查；缺：${gap.join(' / ')}`);
  else ok('可脚本化存量', `${scanner.length} 条标 detect: scanner，全部有检查`);
  claim('README.md', '扫描规则数', /静态扫描，(\d+)\s*条规则/g, () => [impl.size]);
  // 插件自带的 README 是手写文件，随包发出去——它写错的数字，用户装上后第一眼就看到。
  claim('plugin/README.md', '插件 README 的原子数', /(\d+)\s*条原始条目/g, () => [count.total]);
  claim('plugin/README.md', '插件 README 的扫描条数', /(\d+)\s*条启发式检查/g, () => [impl.size]);
}

// ---------- 三档「谁验收」的计数：STATE 现状表里的分子分母必须跟 atlas 对得上 ----------
// 2026-11-15 接手时查出 STATE §1 还写着「102 静态 + 7 渲染、人看其余 347」——
// 三个数字一起过期，而没有任何闸门量过它们（scan 117 / judgment 268 早就变了）。
{
  const by = (d) => atoms.filter((a) => new RegExp(`^detect:\\s*${d}`, 'm').test(a.text)).length;
  const scan = by('scanner');
  const judge = by('judgment');
  const rc = fs.readFileSync(path.join(ROOT, 'tools', 'render-check.mjs'), 'utf8');
  const probes = ((rc.match(/const OWN = new Set\(\[([^\]]+)\]/) || [])[1] || '').split(',').filter(Boolean).length;
  // 2026-11-27：口径从「机器报违反 + 人看其余」改成「逐条判 符合/不符合/判不了」
  //（用户裁定：不需要人工复核，只判有没有照做书里的建议）。断言跟着口径改，不删。
  claim('docs/research/STATE.md', 'STATE §1 机器腿/按体征判条数', /（(\d+) 静态 \+ (\d+) 渲染）直接判，其余 (\d+) 条按体征判/g,
    () => [scan, probes, atoms.length - scan - probes]);
  claim('docs/research/STATE.md', 'STATE §3.3 judgment 条数', /\*\*`judgment` (\d+) 条\*\*/g, () => [judge]);
}

// ---------- 宪章：用户原话不得被改写 ----------
// 目标是需求，不是我们的总结。CHARTER.md 里那句原话必须与 STATE.md §1 引的完全一致——
// 这两处一旦不一致，说明有人在「顺手润色」需求，而那正是最不该悄悄发生的事。
{
  const charter = path.join(ROOT, 'CHARTER.md');
  if (!fs.existsSync(charter)) note('宪章', 'CHARTER.md 不存在（目标与硬规矩的原话放在那里）');
  else {
    const t = fs.readFileSync(charter, 'utf8');
    const goal = (t.match(/^## 最终目标[\s\S]*?^> (.+)$/m) || [])[1]?.trim() || '';
    const hard = (t.match(/^## 硬规矩[\s\S]*?^> (.+)$/m) || [])[1]?.trim() || '';
    const state = fs.readFileSync(path.join(ROOT, 'docs/research/STATE.md'), 'utf8');
    if (!goal || !hard) bad('宪章', 'CHARTER.md 缺「## 最终目标」或「## 硬规矩」下的引用行');
    else if (!state.includes(goal)) bad('宪章', `STATE.md §1 的目标句与 CHARTER.md 不一致（应为「${goal}」）`);
    else ok('宪章', '目标原话与 STATE.md §1 一致；硬规矩在 CHARTER.md 里');
  }
}

// ---------- 冲突写在正文里的欠账 ----------
{
  const bodyOnly = atoms.filter((a) => {
    const m = a.text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!m) return false;
    return !/^conflicts:/m.test(m[1]) && /^conflicts:/m.test(a.text.slice(m[0].length));
  });
  const withAny = atoms.filter((a) => /^conflicts:/m.test(a.text)).length;
  if (bodyOnly.length) note('冲突格式不统一', `${withAny} 条原子有 conflicts，其中 ${bodyOnly.length} 条写在正文里（${bodyOnly.map((a) => a.id).join(' / ')}）——build 已兼容，但应迁回 frontmatter`);
  else ok('冲突格式', `${withAny} 条原子有 conflicts，全部在 frontmatter`);
}

// ---------- 抽取可靠性：review / status ----------
{
  const reviewed = atoms.filter((a) => a.review === 'reviewed').length;
  const stable = atoms.filter((a) => a.status === 'stable').length;
  ok('复核进度', `${reviewed}/${count.total} reviewed、${stable}/${count.total} stable（机器证明不了「该不该存在」，需要人）`);
}

// ---------- 输出 ----------
const g = (lvl) => (lvl === 'error' ? '✗' : lvl === 'note' ? '?' : '✓');
console.log(`\n事实：${count.total} 条原子 / ${domainCount} 域（建议 ${suggestion} / 约束 ${constraint}）`);
console.log(`      ${sourceCount} 本资料，${pages} 页 / ${notes} 条笔记；${packs.length} 个手写 pack，${skillCount} 个技能\n`);
for (const f of findings) console.log(`${g(f.level).padStart(1)} ${f.what.padEnd(18)} ${f.detail}`);
const errs = findings.filter((f) => f.level === 'error').length;
const notesN = findings.filter((f) => f.level === 'note').length;
console.log(`\n${errs ? '✗' : '✓'} selfcheck：${errs} error / ${notesN} note`);
process.exit(errs ? 1 : 0);
