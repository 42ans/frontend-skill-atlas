#!/usr/bin/env node
/**
 * review-packet.mjs — 把「复核 0/409」变成能真的坐下做完的活。
 *
 * 为什么要有它：`review-queue.md` 给了排序，但没给**判**需要的东西——人得自己
 * 打开每个原子、翻到《证据与边界》、再对照断言。409 次这样的往返，没人会做。
 * 这里按风险分批（默认 30 条一批），每条只留判断题需要的那几行：
 * 断言、引文、出处、冲突、不确定标记，外加一行勾选。
 *
 * 机器验不了「这条该不该存在」，但它可以把人的注意力排好、把材料摆齐。
 *
 * 用法：
 *   node tools/review-packet.mjs                 # 默认 30 条一批，写 docs/research/review-batches/
 *   node tools/review-packet.mjs --size=20       # 改每批条数
 *   node tools/review-packet.mjs --out=<目录>
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ATLAS = path.join(ROOT, 'atlas');
const args = process.argv.slice(2);
const SIZE = Number((args.find((a) => a.startsWith('--size=')) || '').split('=')[1]) || 30;
const OUT = path.join(ROOT, (args.find((a) => a.startsWith('--out=')) || '').split('=')[1] || 'docs/research/review-batches');

const walk = (d, o = []) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      if (!e.name.startsWith('_')) walk(p, o);
    } else if (p.endsWith('.md') && !e.name.startsWith('_')) o.push(p);
  }
  return o;
};

const fm = (t, k) => (t.match(new RegExp(`^${k}:\\s*(.+)$`, 'm')) || [])[1]?.trim() ?? '';
const section = (body, name) => {
  const parts = body.split(/^##\s+(.+)$/m);
  for (let i = 1; i < parts.length; i += 2) if (parts[i].trim() === name) return (parts[i + 1] || '').trim();
  return '';
};

const atoms = walk(ATLAS).map((f) => {
  const text = fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const yaml = m ? m[1] : '';
  const body = m ? m[2] : text;
  const evidence = section(body, '证据与边界');
  const quotes = [...evidence.matchAll(/^>\s*"([^"]+)"\s*(?:——|—{1,2}|--|-{2})\s*(.+)$/gm)]
    .map((x) => ({ q: x[1], loc: x[2].trim() }));
  return {
    id: fm(yaml, 'id'),
    domain: fm(yaml, 'domain'),
    stance: fm(yaml, 'stance'),
    severity: fm(yaml, 'severity'),
    title: fm(yaml, 'title'),
    summary: fm(yaml, 'summary'),
    ref: (yaml.match(/^\s*(?:-\s*)?ref:\s*(\S+)/m) || [])[1] ?? '?',
    confidence: fm(yaml, 'confidence'),
    review: fm(yaml, 'review'),
    claim: section(body, '断言'),
    quotes,
    hasConflicts: /^conflicts:/m.test(yaml),
    file: path.relative(ROOT, f).split(path.sep).join('/'),
  };
});

// 风险排序：不确定的、有冲突的先看；其次建议轨（门槛最高）；再按严重度
const RISK = (a) => {
  let s = 0;
  if (a.confidence === 'low') s += 100;
  if (a.hasConflicts) s += 40;
  if (a.stance === 'suggestion') s += 20;
  if (a.severity === 'P0') s += 15;
  else if (a.severity === 'P1') s += 10;
  if (a.quotes.length === 0) s += 50; // 没有逐字引文的，最需要人看
  return s;
};

const pending = atoms.filter((a) => a.review !== 'reviewed').sort((x, y) => RISK(y) - RISK(x) || x.id.localeCompare(y.id));
const batches = [];
for (let i = 0; i < pending.length; i += SIZE) batches.push(pending.slice(i, i + SIZE));

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const pad = (n) => String(n).padStart(2, '0');
batches.forEach((list, i) => {
  const lines = [
    `# 复核批次 ${pad(i + 1)}/${pad(batches.length)}`,
    '',
    `> 共 ${list.length} 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 ` +
      '跑 `node tools/review-packet.mjs` 重新分批。',
    '> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。',
    '',
  ];
  for (const a of list) {
    const flags = [];
    if (a.confidence === 'low') flags.push('confidence: low');
    if (a.hasConflicts) flags.push('有冲突');
    if (a.quotes.length === 0) flags.push('无逐字引文');
    lines.push(`## ${a.id} · ${a.title}`);
    lines.push('');
    lines.push(`\`${a.domain}\` · ${a.stance}${a.severity ? ` · ${a.severity}` : ''} · \`${a.ref}\`${flags.length ? ` · **${flags.join(' / ')}**` : ''}`);
    lines.push('');
    lines.push(`**断言**：${a.claim.replace(/\n+/g, ' ')}`);
    lines.push('');
    if (a.quotes.length) {
      for (const q of a.quotes) lines.push(`> "${q.q}" —— ${q.loc}`);
    } else {
      lines.push('> （没有逐字引文：只有转述。这类必须人判「够不够」）');
    }
    lines.push('');
    lines.push('- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下');
    lines.push('');
  }
  fs.writeFileSync(path.join(OUT, `batch-${pad(i + 1)}.md`), lines.join('\n').replace(/\n{3,}/g, '\n\n'), 'utf8');
});

const low = pending.filter((a) => a.confidence === 'low').length;
const conflict = pending.filter((a) => a.hasConflicts).length;
const noQuote = pending.filter((a) => a.quotes.length === 0).length;
const index = [
  '# 复核材料（按风险分批）',
  '',
  `> 机器生成：\`node tools/review-packet.mjs\`。共 **${pending.length}** 条待复核，每批 ${SIZE} 条，**${batches.length}** 个文件。`,
  '>',
  `> 其中 ${low} 条标了 \`confidence: low\`、${conflict} 条带冲突、${noQuote} 条没有逐字引文。`,
  '',
  '## 怎么用',
  '',
  '1. 从 `batch-01.md` 开始，一条一条看；只看下面的引文够不够撑住「断言」。',
  '2. 三个选项：**通过** / **收窄断言** / **撤下**。收窄就是改《断言》那一段，让每句话都在引文里有对应；撤下写进 `atlas/_inbox/REJECTED-*.md` 并说明挡在哪一问。',
  '3. 判完把原子的 `review` 改成 `reviewed`（通过）或按需改 `status`，再重跑本工具——已复核的不再出现在批次里。',
  '4. 不要按「我觉得这不对」判；判据是**断言有没有超出引文**，这是本库唯一的口径。',
  '',
  '## 为什么是这个顺序',
  '',
  '不确定（`confidence: low`）→ 有冲突（两个来源说法不同）→ 建议轨（门槛最高，错了代价最大）→ 严重度。',
  '没有逐字引文的排在最前：机器完全帮不上忙，只能靠人。',
  '',
];
fs.writeFileSync(path.join(OUT, 'README.md'), index.join('\n'), 'utf8');

console.log(`✓ ${pending.length} 条待复核 → ${batches.length} 批（每批 ${SIZE}）→ ${path.relative(ROOT, OUT)}`);
console.log(`  低置信 ${low} · 有冲突 ${conflict} · 无逐字引文 ${noQuote}`);
