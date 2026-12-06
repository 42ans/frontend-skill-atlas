#!/usr/bin/env node
/**
 * build-atlas.mjs — 一份知识源，多出口编译。
 *
 *   atlas/**\/*.md  ──▶  dist/AGENTS.md          规则版（给编码代理直接吃，有 token 预算）
 *                        dist/rules/<domain>.md  分域规则
 *                        dist/tells/catalog.md   反模式目录（按严重度）
 *                        dist/llms.txt           L0 索引（≤300 tokens）
 *                        dist/atoms.json         机器可读索引（给 scanner 用）
 *
 * 预算超了就让 build 失败，而不是靠自觉（one-furnace §2.6）。
 *
 * 用法：
 *   node tools/build-atlas.mjs            # 编译到 dist/
 *   node tools/build-atlas.mjs --check    # 校验预算 + dist 是否与源同步，不写文件
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

// frontmatter / 小节解析只有一份，在 core/store.mjs：这份是编译期的消费者，
// 再抄一版就会出现「构建时看到 489 条、运行时看到 488 条」这种没法查的偏差。
import { splitFrontmatter, field, section, listField } from '../core/store.mjs';

const ROOT = process.cwd();
const ATLAS = path.join(ROOT, 'atlas');
const DIST = path.join(ROOT, 'dist');
const CHECK_ONLY = process.argv.includes('--check');

// 上限是硬失败（超了会撑爆上下文）；下限只是提醒（低于下限说明这包可能退化成 ID 清单）
// skill 预算 2026-11-15 重构后重定：技能拆成一个启动技能 + 每模块一个导览技能，正文只留
// 路由与 3–5 条硬规则（300–900 tokens），表格与知识在 tables/ 与 lookup 里。
// 旧的 900–1300 是单文件大技能的标准，留着会让每个模块都软报警。
// llms 380→500：L0 现在要带「模块 → 技能」的路由表（7 行），否则只拿 llms.txt 的消费者
// 会不知道有模块这一层。
const BUDGET = { agents: 2000, llms: 500, skill: [280, 1000], pack: [1500, 4000] };

const DOMAIN_LABEL = {
  typography: '排版', color: '颜色', layout: '布局', space: '间距', depth: '纵深与阴影', icon: '图标', dataviz: '数据可视化',
  motion: '动效', a11y: '无障碍', copy: '文案', component: '组件', system: '设计系统',
};

function approxTokens(s) {
  const cjk = (s.match(/[\u3000-\u9fff\uff00-\uffef]/g) || []).length;
  return Math.ceil(cjk + (s.length - cjk) / 4);
}

// ---------- 读取：复用 core 的宽松解析 ----------

// 生成物一律带 SPDX 行：许可是发出去的东西，不该只写在 README 里。
// 放在 frontmatter 之后，免得把 `---` 开头的解析器打翻。
const SPDX = '<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->';
function withSpdx(text) {
  const m = text.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/);
  if (m) return `${m[0]}\n${SPDX}\n\n${text.slice(m[0].length)}`;
  return `${SPDX}\n\n${text}`;
}

// 冲突项可能是原子 ID（内联数组写法），也可能是整句（散文写法）
const CONFLICT_ID = /^[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-\d+$/;
const conflictText = (a) => (a.conflicts || [])
  .map((c) => (CONFLICT_ID.test(c) ? `与 \`${c}\` 相冲突` : c))
  .join('；');

function loadAtoms() {
  const out = [];
  if (!fs.existsSync(ATLAS)) return out;
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) { if (!e.name.startsWith('_')) walk(p); }
      else if (e.name.endsWith('.md') && !e.name.startsWith('_')) out.push(p);
    }
  };
  walk(ATLAS);

  const atoms = [];
  for (const f of out) {
    const text = fs.readFileSync(f, 'utf8');
    const split = splitFrontmatter(text);
    if (!split) continue;
    const y = split.yaml;
    const id = field(y, 'id');
    if (!id) continue;
    atoms.push({
      id,
      type: field(y, 'type'),
      stance: field(y, 'stance'),
      title: field(y, 'title'),
      summary: field(y, 'summary'),
      domain: field(y, 'domain'),
      platform: field(y, 'platform'),
      severity: field(y, 'severity'),
      detect: field(y, 'detect'),
      tier: field(y, 'source_tier'),
      status: field(y, 'status'),
      // 不确定性必须进会编译的字段：否则 packs 里只剩标题和 severity，读者看不到「这是推断」
      confidence: field(y, 'confidence'),
      // 来源冲突同样必须进可编译字段：只留在原子文件里，读包的人就看不到
      // 历史遗留：有 6 条把 conflicts 写在了正文（早于 schema 统一），这里一并收进来
      conflicts: [...new Set([...listField(y, 'conflicts'), ...listField(split.body, 'conflicts')])],
      ref: (y.match(/ref:\s*(\S+)/) || [])[1] || '',
      loc: (y.match(/loc:\s*"?([^"\n]+)"?/) || [])[1] || '',
      claim: section(split.body, '断言'),
      signs: section(split.body, '体征'),
      fix: section(split.body, '修复'),
      file: path.relative(ROOT, f).split(path.sep).join('/'),
    });
  }
  // 建议在前，约束在后；同类按 domain 聚
  atoms.sort((a, b) => (a.stance === b.stance ? a.domain.localeCompare(b.domain) : a.stance === 'suggestion' ? -1 : 1));
  return atoms;
}

// ---------- 编译 ----------

// 头部只印**内容指纹**，不印生成日期。
// 为什么：日期让产物每天都不是输入的纯函数——过了零点 `--check` 必红一次，而重建一次它又变了，
// 所以日期既证明不了「这是同一版」，也挡不住任何人。指纹相反：同样 489 条必得同一串，
// 不同就是内容变了，一眼能看出来。（`build-plugin` 早就因为同一个理由剥掉了 atoms.json 的时间戳。）
const fingerprint = (atoms) =>
  crypto
    .createHash('sha256')
    .update(atoms.map((a) => `${a.id}\u0000${a.title}`).sort().join('\n'))
    .digest('hex')
    .slice(0, 8);

const preamble = (fp) => `# 前端设计规则（自动生成，勿手改）

> 源：\`atlas/\` · 内容指纹 ${fp}
> 每条都带出处页码；与你的直觉冲突时，以条目为准，不要自行发挥。

## 使用顺序

1. **先定这一屏要解决的一条流程**（\`RU-ST-01\`）：用户从哪进、看到什么、点哪个、然后发生什么。先写流程，再定布局；外壳（导航、页脚）可以晚些再画，书里没有指出它们有问题。
2. **再读建议**（下面第一节）：它们决定「做成什么样」，按情境取舍，不是硬性规定。
3. **最后过约束**（第二节）：约束只负责不让你出错，不负责让设计变好。
`;

function compileAgents(atoms) {
  const sug = atoms.filter((a) => a.stance === 'suggestion');
  const con = atoms.filter((a) => a.stance !== 'suggestion');
  const lines = [preamble(fingerprint(atoms)), '## 一、建议（决定做成什么样）\n'];
  lines.push(`共有 **${sug.length} 条**建议，按任务分组在 \`packs/\`，逐条在 \`rules/<域>.md\`。`);
  lines.push('**只读本文件就开工是无效的**：本文件只有 P0 清单，不含「做成什么样」。');
  lines.push('动手前先读 `skills/frontend-design/SKILL.md`，按它的路由装 1–3 个模块技能，再按模块目录挑条目。');
  lines.push('\n## 二、硬约束（不许出的错）\n');
  let dom = '';
  for (const a of con.filter((x) => x.severity === 'P0')) {
    if (a.domain !== dom) { dom = a.domain; lines.push(`\n### ${DOMAIN_LABEL[dom] || dom}\n`); }
    lines.push(`- [MUST/P0] ${a.claim || a.title}（\`${a.id}\`）`);
  }

  const p1 = con.filter((x) => x.severity === 'P1');
  const soft = con.filter((x) => x.severity === 'P2');
  if (p1.length || soft.length) {
    lines.push('\n## 三、其余约束（按域查，不常驻）\n');
    lines.push(`另有 **${p1.length} 条 P1** 与 **${soft.length} 条 P2** 约束，都写在 \`packs/<域>.md\` 里：\n`);
    const byDom = new Map();
    for (const a of [...p1, ...soft]) byDom.set(a.domain, (byDom.get(a.domain) || 0) + 1);
    for (const [d, n] of [...byDom.entries()].sort((a, b) => b[1] - a[1])) {
      lines.push(`- ${DOMAIN_LABEL[d] || d}（${n}）→ \`packs/${d}.md\``);
    }
    lines.push('\n**做哪一屏，就先读对应的 pack；本文件只保证不犯 P0 的错。**');
  }
  lines.push('\n## 四、怎么自查\n');
  lines.push('改完之后逐条对照体征：`dist/tells/catalog.md`；能脚本查的先跑 `node tools/scan.mjs <文件>`。');
  lines.push('发现条目里没写的情况，不要自己发明规则，回头查 `atlas/<域>/<ID>.md` 的《证据与边界》——那里有原话与页码。');
  return lines.join('\n');
}

/** 模块清单：路由表与「按模块读」的说明都从这份数据来，别在生成的文档里再抄一遍。 */
const MODULES_DIR = path.join(ROOT, 'modules');
const MODULES = fs.readdirSync(MODULES_DIR)
  .filter((f) => f.endsWith('.json') && f !== 'sources.json')
  .map((f) => JSON.parse(fs.readFileSync(path.join(MODULES_DIR, f), 'utf8')))
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.id.localeCompare(b.id));
const READY_MODULES = MODULES.filter((m) => m.status !== 'planned');

function compileDomain(atoms) {
  const map = new Map();
  for (const a of atoms) {
    if (!map.has(a.domain)) map.set(a.domain, []);
    map.get(a.domain).push(a);
  }
  const out = new Map();
  for (const [d, list] of map) {
    const lines = [`# ${DOMAIN_LABEL[d] || d}（${list.length} 条）\n`];
    for (const a of list) {
      lines.push(`## ${a.title}  \n\`${a.id}\` · ${a.stance} · ${a.detect} · ${a.ref} ${a.loc}\n`);
      lines.push(a.claim);
      if (a.signs) lines.push(`\n**体征**：${a.signs}`);
      if (a.fix) lines.push(`\n**修复**：${a.fix}`);
      if (a.conflicts?.length) lines.push(`\n**另有说法**：${conflictText(a)}（来源冲突，不裁决，按情境取舍）`);
      lines.push('\n');
    }
    out.set(d, lines.join('\n'));
  }
  return out;
}

function compilePack(d, list) {
  const bySev = (a, b) => (a.severity || 'P9').localeCompare(b.severity || 'P9');
  const hard = list.filter((a) => a.stance !== 'suggestion').sort(bySev);
  const soft = list.filter((a) => a.stance === 'suggestion');
  // 冲突必须在包里可见：否则读包的人以为只有一种说法
  const cf = (a) => (a.conflicts?.length ? `\n  - 〔另有：${conflictText(a)}〕` : '');
  const lines = [
    `# ${DOMAIN_LABEL[d] || d}（${list.length} 条）`,
    '',
    '> 自动生成：只列断言与摘要，完整条目（体征、正反例、边界）在 `rules/' + d + '.md`。',
    '> 「约束」是不许违反的；「建议」按情境取舍。',
    '> 读完本包再写代码；本包是「没有模块目录时的退路」，有目录时按 `skills/frontend-design/SKILL.md` 的路由走。',
    '',
  ];
  if (hard.length) {
    lines.push('## 约束\n');
    for (const a of hard) lines.push(`- **[${a.severity || '—'}] ${a.title}**（\`${a.id}\`）${a.summary ? '：' + a.summary : ''}${a.confidence === 'low' ? ' 〔推断·low confidence，证据见规则文件〕' : ''}${cf(a)}`);
    lines.push('');
  }
  if (soft.length) {
    lines.push('## 建议\n');
    for (const a of soft) lines.push(`- **${a.title}**（\`${a.id}\`）${a.summary ? '：' + a.summary : ''}${a.confidence === 'low' ? ' 〔推断·low confidence，证据见规则文件〕' : ''}${cf(a)}`);
    lines.push('');
  }
  return lines.join('\n');
}

function compileTells(atoms) {
  const tells = atoms.filter((a) => a.type === 'tell' || a.signs).sort((a, b) => (a.severity || 'P9').localeCompare(b.severity || 'P9'));
  const lines = ['# 反模式目录\n', '按严重度排序。⚙ = 可脚本检测，👁 = 需看像素，🧠 = 需读意图。\n'];
  const icon = { scanner: '⚙', render: '👁', judgment: '🧠' };
  for (const a of tells) {
    lines.push(`## ${icon[a.detect] || '·'} ${a.title}  \n\`${a.id}\` · ${a.severity || '建议'} · ${a.ref} ${a.loc}\n`);
    if (a.signs) lines.push(`${a.signs}\n`);
    if (a.fix) lines.push(`**修**：${a.fix}\n`);
  }
  return lines.join('\n');
}

function compileLlms(atoms) {
  // 路由表从 modules/ 生成：模块清单只该有一处真话
  const routes = READY_MODULES.map((m) => `| ${m.title} | \`${m.skill}\` |`).join('\n');
  const planned = MODULES.filter((m) => m.status === 'planned').map((m) => m.title).join('、');

  return `# LLM 前端技能图鉴

> ${atoms.length} 条已溯源的前端设计知识，来自人类专业书、官方规范与业界公开的规则集，按 ${READY_MODULES.length} 个模块组织。

## 怎么用（先读这条）

只读本页或 \`AGENTS.md\` 就开工，等于只拿到一张目录——本页是索引。
先读 \`skills/frontend-design/SKILL.md\`，按它的路由装 1–3 个模块技能；模块技能里有一张分区目录，
目录指向 \`skills/<技能>/tables/<分区>.md\`；要改的那 3–5 条，再去 \`atlas/<域>/<ID>.md\` 取原文与页码。

**不要把表通读完**：${atoms.length} 条读完也记不住，你要的是这次要改的那几条。

## 入口

- \`skills/frontend-design/SKILL.md\` — 启动技能：路由 + 三条硬流程 + 五条禁令
- \`skills/<技能>/SKILL.md\` — 模块导览：目录 + 怎么挑 + 这个模块最容易犯的 5 条
- \`atlas/<域>/<ID>.md\` — 原文：断言、体征、修复、正反例、引文与页码
- \`packs/<域>.md\`、\`rules/<域>.md\`、\`tells/catalog.md\` — 没有模块目录时的退路
- \`AGENTS.md\` — P0 不许出错的清单 · \`atoms.json\` — 机器索引

## 模块 → 技能

| 模块 | 技能 |
| --- | --- |
${routes}

计划中、还没有条目的模块：${planned}。**没有技能**——库里没有出处，不要假装有。
`;
}

// ---------- main ----------

const atoms = loadAtoms();
if (atoms.length === 0) {
  console.error('atlas/ 里没有原子，build 无事可做');
  process.exit(1);
}

const agents = compileAgents(atoms);
const llms = compileLlms(atoms);
const domains = compileDomain(atoms);
const tells = compileTells(atoms);

// 预算量的是**最终产物**：SPDX 行也是要付 token 的，不能量完正文再补一行
const tAgents = approxTokens(withSpdx(agents));
const tLlms = approxTokens(llms);
const fail = [];
if (tAgents > BUDGET.agents) fail.push(`AGENTS.md ≈${tAgents} tokens > 预算 ${BUDGET.agents}`);
if (tLlms > BUDGET.llms) fail.push(`llms.txt ≈${tLlms} tokens > 预算 ${BUDGET.llms}`);
// L3 单条预算按来源分级，与 lint-atlas.mjs 的 L3_BUDGET 保持一致
const L3_BUDGET = { book: 800, wheel: 800, guideline: 1200, standard: 1200 };
const oversize = atoms.flatMap((a) => {
  const text = fs.readFileSync(path.join(ROOT, a.file), 'utf8');
  const tier = (text.match(/^source_tier:\s*(\S+)/m) || [])[1] || '';
  const budget = L3_BUDGET[tier] ?? 800;
  const t = approxTokens(text);
  return t > budget ? [`${a.id} ≈${t} tokens，超过 L3 预算 ${budget}（${tier || '未标来源'}）`] : [];
});
if (oversize.length) fail.push(...oversize);

// L1 / L2 预算：渐进式披露靠预算守，不靠自觉
const listMd = (dir) => {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? listMd(p) : (p.endsWith('.md') ? [p] : []);
  });
};
const skills = listMd(path.join(ROOT, 'skills')).filter((f) => f.endsWith('SKILL.md'));
// 技能目录里的**全部**文件都要进 dist：正文（SKILL.md）、构建期目录（index.md）、
// 以及分区表（tables/*.md）。只拷 SKILL.md 的话，插件里技能引用的 tables/ 全是空指针。
const skillTree = listMd(path.join(ROOT, 'skills'));
const packs = listMd(path.join(ROOT, 'packs'));
const softWarn = [];
for (const f of skills) {
  const t = approxTokens(fs.readFileSync(f, 'utf8'));
  const name = `${path.basename(path.dirname(f))}/SKILL.md`;
  if (t > BUDGET.skill[1]) fail.push(`${name} ≈${t} tokens，超过上限 ${BUDGET.skill[1]}`);
  if (t < BUDGET.skill[0]) softWarn.push(`${name} ≈${t} tokens，低于下限 ${BUDGET.skill[0]}（可能信息不足）`);
}
for (const f of packs) {
  const t = approxTokens(fs.readFileSync(f, 'utf8'));
  const name = path.basename(f);
  if (t > BUDGET.pack[1]) fail.push(`${name} ≈${t} tokens，超过上限 ${BUDGET.pack[1]}`);
  if (t < BUDGET.pack[0]) softWarn.push(`${name} ≈${t} tokens，低于下限 ${BUDGET.pack[0]}（可能信息不足）`);
}

if (fail.length) {
  console.error('✗ 预算检查失败：');
  for (const f of fail) console.error('  ' + f);
  if (CHECK_ONLY) process.exit(1);
  console.error('\n仍会写出文件，但不要发布。');
}
for (const w of softWarn) console.log(`! ${w}`);

// 先把「应该写什么」算进内存，再决定是写还是比对。
// 为什么：--check 以前只校验预算，从不看 dist 是否过期——`dist/skills/ui-design/SKILL.md`
// 里写着 447 条（真实 456）也照样 ✓，而那正是要发给别人的插件里那份。
// 这是本项目第三次遇到同类「假清白」（前两次：scan.mjs 找不到表、Chrome --dump-dom 空输出）。
const walkDist = (dir, base = dir, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkDist(p, base, out);
    else out.push(path.relative(base, p).replace(/\\/g, '/'));
  }
  return out;
};
const outputs = new Map();
const w = (p, s) => outputs.set(p.replace(/\\/g, '/'), p.endsWith('.md') ? withSpdx(s) : s);
w('AGENTS.md', agents);
w('llms.txt', llms);
w('tells/catalog.md', tells);
for (const [d, s] of domains) w(`rules/${d}.md`, s);
// 按域自动生成 L2 pack：没有手写 pack 的域（动效、数据、图标、系统…）也能被技能找到
for (const d of domains.keys()) {
  w(`packs/${d}.md`, compilePack(d, atoms.filter((a) => a.domain === d)));
}
w('atoms.json', JSON.stringify({ license: 'CC-BY-SA-4.0', generated: new Date().toISOString(), count: atoms.length, atoms }, null, 2));

// skills 与 packs 原样进 dist，保持一套相对路径
for (const [src, sub] of [[skillTree, 'skills'], [packs, 'packs']]) {
  const root = path.join(ROOT, sub);
  for (const f of src) w(path.join(sub, path.relative(root, f)), fs.readFileSync(f, 'utf8'));
}

// 比内容不比时间：atoms.json 的 generated 每次都变，去掉它再比
const norm = (rel, s) => {
  const t = s.replace(/\r\n/g, '\n');
  if (rel !== 'atoms.json') return t;
  const j = JSON.parse(t);
  delete j.generated;
  return JSON.stringify(j);
};

if (CHECK_ONLY) {
  const drift = [];
  for (const [rel, want] of outputs) {
    const abs = path.join(DIST, rel);
    if (!fs.existsSync(abs)) drift.push(`缺  ${rel}`);
    else if (norm(rel, fs.readFileSync(abs, 'utf8')) !== norm(rel, want)) drift.push(`旧  ${rel}`);
  }
  const managed = new Set(outputs.keys());
  const extra = walkDist(DIST).filter((rel) => !managed.has(rel));
  if (drift.length || extra.length) {
    console.error(`✗ dist/ 与源不同步：${drift.length} 个待更新，${extra.length} 个多余`);
    for (const d of drift.slice(0, 12)) console.error(`  - ${d}`);
    for (const e of extra.slice(0, 12)) console.error(`  + ${e}（dist 里有、源里没有）`);
    console.error('\n跑 node tools/build-atlas.mjs 重建，再跑 node tools/build-plugin.mjs。');
    process.exit(1);
  }
  console.log(`✓ dist/ 与源同步（${outputs.size} 个文件）；${atoms.length} 条原子，AGENTS.md ≈${tAgents} tokens，llms.txt ≈${tLlms} tokens`);
  process.exit(fail.length ? 1 : 0);
}

fs.mkdirSync(path.join(DIST, 'rules'), { recursive: true });
fs.mkdirSync(path.join(DIST, 'tells'), { recursive: true });
for (const [rel, content] of outputs) {
  const abs = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content.replace(/\r\n/g, '\n'), 'utf8');
}
// 源里没有的旧产物要清掉，否则 --check 下次会红，而人也分不清哪个文件还算数
for (const rel of walkDist(DIST)) if (!outputs.has(rel)) fs.rmSync(path.join(DIST, rel), { force: true });

const sug = atoms.filter((a) => a.stance === 'suggestion').length;
console.log(`✓ 编译 ${atoms.length} 条（建议 ${sug} / 约束 ${atoms.length - sug}）`);
console.log(`  AGENTS.md  ≈${tAgents} tokens   ${tAgents > BUDGET.agents ? '✗ 超预算' : '✓'}`);
console.log(`  llms.txt   ≈${tLlms} tokens   ${tLlms > BUDGET.llms ? '✗ 超预算' : '✓'}`);
console.log(`  rules/     ${domains.size} 个域`);
console.log(`  skills/    ${skills.length} 个`);
console.log(`  packs/     ${packs.length} 个`);
console.log(`  atoms.json ${atoms.length} 条`);
process.exit(fail.length ? 1 : 0);
