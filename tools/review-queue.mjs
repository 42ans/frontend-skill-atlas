#!/usr/bin/env node
/**
 * review-queue.mjs — 把「人该先复核哪条」排成队列。
 *
 * 背景：复核进度是 0/369，而机器闸门只能证明「引文逐字存在、字段自洽」，
 * 证明不了「引文够不够撑这条断言」。人不可能从头逐条读 369 条，
 * 所以这里按**出错代价**排序，把人的第一小时花在最可疑的条目上。
 *
 * 这份队列只排先后，不判对错。分数高 ≠ 一定是坏的，只表示「值得先看」。
 *
 * 用法：
 *   node tools/review-queue.mjs              # 前 40 条
 *   node tools/review-queue.mjs --all        # 全部
 *   node tools/review-queue.mjs --why        # 每条附风险理由
 *   node tools/review-queue.mjs --out=docs/research/review-queue.md
 */
import fs from 'node:fs';
import path from 'node:path';

const argv = process.argv.slice(2);
const ALL = argv.includes('--all');
const WHY = argv.includes('--why');
const OUT = (argv.find((a) => a.startsWith('--out=')) || '').slice(6);
const TOP = 40;

const walk = (dir, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
};
const fm = (t, k) => (t.match(new RegExp(`^${k}:\\s*(.+)$`, 'm')) || [])[1]?.trim() ?? '';

// ---- 先读一遍，拿到「每个来源贡献多少原子」 ----
const files = walk('atlas').filter((f) => f.endsWith('.md') && !f.includes('_inbox') && !path.basename(f).startsWith('_'));
const atoms = files.map((f) => {
  const t = fs.readFileSync(f, 'utf8');
  const ev = [...t.matchAll(/^\s+-\s*ref:\s*(.+)$/gm)].map((m) => m[1].trim().replace(/^["']|["']$/g, ''));
  const rel = [...t.matchAll(/^\s+relation:\s*(\S+)/gm)].map((m) => m[1].trim());
  return {
    id: fm(t, 'id'),
    title: fm(t, 'title'),
    domain: fm(t, 'domain'),
    stance: fm(t, 'stance'),
    type: fm(t, 'type'),
    severity: fm(t, 'severity'),
    tier: fm(t, 'source_tier'),
    confidence: fm(t, 'confidence'),
    relation: rel,
    refs: [...new Set(ev)],
    hasQuote: /^>\s*"/m.test(t),
    hasConflict: /^conflicts:/m.test(t),
    hasModalityCheck: /^modality_check:/m.test(t),
    file: path.relative('.', f),
  };
});
const refCount = {};
const domainCount = {};
for (const a of atoms) {
  for (const r of a.refs) refCount[r] = (refCount[r] || 0) + 1;
  domainCount[a.domain] = (domainCount[a.domain] || 0) + 1;
}

// ---- 风险信号 ----
// 「半成品来源」：项目自己认定还没读完或抓不到设计指引的来源，见 debt-register §3
const HALF_BAKED = new Set(['material3', 'fluent2']);

function risks(a) {
  const r = [];
  if (a.stance === 'suggestion' && a.tier === 'wheel') r.push(['轮子支撑建议', 5]);
  if (a.confidence === 'low') r.push(['confidence: low（推断已进包）', 4]);
  if (a.hasModalityCheck) r.push(['曾报情态漂移，靠 modality_check 放行', 4]);
  if (a.refs.some((x) => HALF_BAKED.has(x))) r.push(['半成品来源（设计指引未读到）', 3]);
  if (!a.hasQuote) r.push(['无逐字引文，纯转述', 3]);
  if (a.stance === 'suggestion' && a.refs.length === 1) r.push(['建议只有一条证据', 2]);
  if (a.refs.some((x) => (refCount[x] || 0) <= 2)) r.push(['来源只贡献 ≤2 条，样本极薄', 2]);
  if (domainCount[a.domain] <= 10) r.push([`${a.domain} 全域只有 ${domainCount[a.domain]} 条，单条即代表一域`, 2]);
  if (a.hasConflict) r.push(['有来源冲突，读者看不到', 2]);
  if (a.severity === 'P0') r.push(['P0，判错代价最大', 1]);
  if (a.type === 'rule' && a.stance === 'suggestion') r.push(['「建议」却写成 rule 形态', 1]);
  return r;
}

const scored = atoms
  .map((a) => { const rs = risks(a); return { ...a, rs, score: rs.reduce((s, [, w]) => s + w, 0) }; })
  .filter((a) => a.score > 0)
  .sort((x, y) => y.score - x.score || x.id.localeCompare(y.id));

// ---- 输出 ----
const short = (s, n) => (s.length > n ? `${s.slice(0, n)}…` : s);
const lines = [];
lines.push('# 复核队列（按出错代价排序）');
lines.push('');
lines.push('> 由 `node tools/review-queue.mjs` 生成。**只排先后，不判对错**：分数高只说明值得先看。');
lines.push(`> 生成时共 ${atoms.length} 条原子，其中 ${scored.length} 条带风险信号。`);
lines.push('');
const byReason = {};
for (const a of scored) for (const [why] of a.rs) byReason[why] = (byReason[why] || 0) + 1;

// 语料层面的事实：不是某一条的风险，而是整批的形状
const sug = atoms.filter((a) => a.stance === 'suggestion');
const corpus = [
  ['建议项只有一条证据', sug.filter((a) => a.refs.length === 1).length, `占建议总数 ${sug.length} 的 ${Math.round((sug.filter((a) => a.refs.length === 1).length / sug.length) * 100)}%——单句支撑是常态，不是个别问题`],
  ['建议项来自半成品来源', sug.filter((a) => a.refs.some((x) => HALF_BAKED.has(x))).length, 'Material 3 / Fluent 2：项目自己认定「设计指引没读到」'],
  ['带 conflicts 的原子', atoms.filter((a) => a.hasConflict).length, '冲突只在原子文件里，进不了 pack——读包的人看不到'],
  ['无逐字引文的原子', atoms.filter((a) => !a.hasQuote).length, '纯转述，`verify-atoms` 报 no-quote，只能人看'],
  ['confidence: low', atoms.filter((a) => a.confidence === 'low').length, '已在 pack 里标「推断」'],
];

lines.push('## 语料层面的形状');
lines.push('');
lines.push('| 事实 | 数 | 说明 |');
lines.push('| --- | --- | --- |');
for (const [k, v, d] of corpus) lines.push(`| ${k} | ${v} | ${d} |`);
lines.push('');
lines.push('## 信号分布');
lines.push('');
lines.push('| 信号 | 条数 |');
lines.push('| --- | --- |');
for (const [k, v] of Object.entries(byReason).sort((a, b) => b[1] - a[1])) lines.push(`| ${k} | ${v} |`);
lines.push('');
const list = ALL ? scored : scored.slice(0, TOP);
lines.push(`## 队列${ALL ? '（全部）' : `（前 ${list.length} 条）`}`);
lines.push('');
lines.push('| # | 分 | ID | 域 | 标题 | 风险 |');
lines.push('| --- | --- | --- | --- | --- | --- |');
list.forEach((a, i) => {
  // WHY 关掉时只取第一条风险原因的前 12 字；map 出的是数组，别直接 .split
  const why = WHY
    ? a.rs.map(([w]) => w).join('；')
    : String(a.rs.map(([w]) => w).join('；')).split('（')[0].slice(0, 12);
  lines.push(`| ${i + 1} | ${a.score} | \`${a.id}\` | ${a.domain} | ${short(a.title, 28)} | ${why} |`);
});
lines.push('');
lines.push('## 怎么用');
lines.push('');
lines.push('1. 从上往下看，每条只回答一个问题：**引文够不够撑这条断言**（不是「引文在不在」——那已经验过）。');
lines.push('2. 撑得住 → 把 `review: unreviewed` 改成 `reviewed`，`status` 改 `reviewed`；撑不住 → 改断言或撤下（记进 `atlas/_inbox/REJECTED-*.md`）。');
lines.push('3. 一次只动一批，改完跑 `node tools/verify-atoms.mjs && node tools/lint-atlas.mjs`。');

const text = `${lines.join('\n')}\n`;
if (OUT) {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, text, 'utf8');
  console.log(`已写 ${OUT}（${list.length} 条 / 共 ${scored.length} 条带信号 / ${atoms.length} 条原子）`);
} else {
  console.log(text);
}
