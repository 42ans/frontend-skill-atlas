#!/usr/bin/env node
// check-verbatim.mjs — 逐字校对：候选引文是否真的**原样**出现在指定源文件里，
// 并且**就在 loc 说的那一页**。
//
//   node tools/check-verbatim.mjs <candidates.json> [--loose] [--json] [--allow-printed]
//
// 输入 candidates.json：
//   [{ "book": "<原子 id 或书名>", "loc": "p.168 / 章节", "quote": "...",
//      "file": "<相对项目根的源文件>" }]
//   一个原子可能同时引多本书（`files: [...]`），引文没标明出处时，只要在**任一**来源的
//   对应页上原文命中就算通过——这是原子体的真实形态：正文只写页码，出处由 frontmatter
//   的 evidence.ref 给出。
//
// 判定五档：
//   exact   —— 去掉换行/多余空格后原样命中，且就在 loc 说的那一页（唯一可接受）
//   loose   —— 只在把引号、破折号、省略号归一化后才命中（引文改了标点，必须改回原文）
//   HYPH    —— 只比字母数字才命中：连字符写法（low-contrast / low contrast）或 ligature
//              差异，字母逐字相同。单列一档，方便人决定是改引文还是放过
//   PRINTED —— 引文存在，但 loc 写的是**书上印的页码**；按约定应写 PDF 页序号
//   FAIL    —— 未命中，或命中在别的页（页码对不上 = 定位不可复现）
//
// 为什么查页码：旧版只做全文 `includes`，引文抄对、页码抄错也照样 exact。
// 而 PDF 页序号与书上印的页码通常不相等（About Face 差 30、Form Design Patterns 差 2），
// 复核的人按 loc 翻书会翻到别的页——这等于引用不可复现。
// 约定见 docs/sources-map.md：atoms 里的 `p.N` 一律指 PDF 页序号。
//
// 为什么单独一个工具：吸收书稿时引文由子代理手抄，抄错一个标点就等于伪造引用。
// 这个检查不进 gates（gates 只跑 atoms），是吸收阶段的守门员。

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--'));
if (!file) { console.error('usage: node tools/check-verbatim.mjs <candidates.json> [--loose] [--json]'); process.exit(2); }

const collapse = (s) => String(s || '').replace(/\s+/g, '');
// 有些源是 EPUB 转出来的，正文里留着 &rsquo; 这类实体（the-icon-handbook 整本如此）。
// 不还原就永远对不上原文，所以取文本时先还原实体。
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', rsquo: '\u2019', lsquo: '\u2018', ldquo: '\u201c', rdquo: '\u201d', mdash: '\u2014', ndash: '\u2013', hellip: '\u2026', deg: '\u00b0', times: '\u00d7' };
const decodeEntities = (s) => String(s || '').replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (m, k) => {
  if (k[0] === '#') return String.fromCodePoint(k[1] === 'x' || k[1] === 'X' ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10));
  return ENT[k] ?? m;
});
// 排版断字：PDF 里 "bal-\n\nance" 是换行断字，不是原文里的连字符。
// 只在「小写字母 + 连字符 + 换行 + 小写字母」时拼回去，保留 state-of-the-art 这类真连字符。
const dehyph = (s) => String(s || '').replace(/(?<=\p{Ll})-[ \t]*\n[ \t\n]*(?=\p{Ll})/gu, '');
const looseNorm = (s) => collapse(s)
  .replace(/[\u2018\u2019\u201a\u201b]/g, "'")
  .replace(/[\u201c\u201d\u201e\u201f]/g, '"')
  .replace(/[\u2013\u2014\u2015]/g, '-')
  .replace(/\u2026/g, '...')
  .replace(/\u00b7/g, '.');
// 最后一层：只比字母数字。用于容忍"low-contrast / low contrast"这类连字符与空格的
// 排版差异，以及 ligature（ﬁ → fi）。到这一层才重合，说明字母逐字相同，
// 但标点/连字符与原文不一致——单列一档，不当作命中原文。
const LIG = { '\uFB00': 'ff', '\uFB01': 'fi', '\uFB02': 'fl', '\uFB03': 'ffi', '\uFB04': 'ffl', '\uFB05': 'st', '\uFB06': 'st' };
const lettersOnly = (s) => String(s || '')
  .replace(/[\uFB00-\uFB06]/g, (c) => LIG[c])
  .toLowerCase()
  .replace(/[^\p{L}\p{N}]/gu, '');

const candidates = JSON.parse(fs.readFileSync(file, 'utf8'));
const cache = new Map();
const readSrc = (rel) => {
  if (!cache.has(rel)) {
    const p = path.resolve(ROOT, rel);
    cache.set(rel, fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null);
  }
  return cache.get(rel);
};
// pages.jsonl 需要按页查，不能当整块文本
const pageCache = new Map();
const readPages = (rel) => {
  if (!pageCache.has(rel)) {
    const p = path.resolve(ROOT, rel);
    if (!fs.existsSync(p)) { pageCache.set(rel, null); return null; }
    const recs = fs.readFileSync(p, 'utf8').split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
    for (const r of recs) if (typeof r.text === 'string') r.text = decodeEntities(r.text);
    pageCache.set(rel, recs);
  }
  return pageCache.get(rel);
};
const allowPrinted = args.includes('--allow-printed');
const locPage = (loc) => {
  const s = String(loc || '');
  return Number((s.match(/(?:^|[^0-9])p\.?\s*(\d{1,4})/i) || s.match(/^(\d{1,4})\b/) || [])[1] || 0);
};

// 在一本书的逐页文本里定位引文，返回最严的一档
function matchInPages(recs, quote) {
  const q = collapse(quote);
  const exact = recs.filter((r) => collapse(r.text).includes(q));
  if (exact.length) return { tier: 'exact', pages: exact.map((r) => r.page), printed: exact.map((r) => r.printed) };
  const qd = collapse(dehyph(quote));
  const hy = recs.filter((r) => collapse(dehyph(r.text)).includes(qd));
  if (hy.length) return { tier: 'exact', hyphen: true, pages: hy.map((r) => r.page), printed: hy.map((r) => r.printed) };
  const ln = collapse(looseNorm(quote));
  const lo = recs.filter((r) => collapse(looseNorm(dehyph(r.text))).includes(ln) || collapse(looseNorm(r.text)).includes(ln));
  if (lo.length) return { tier: 'loose', pages: lo.map((r) => r.page) };
  const lq = lettersOnly(quote);
  const le = recs.filter((r) => lettersOnly(dehyph(r.text)).includes(lq));
  if (le.length) return { tier: 'letters', pages: le.map((r) => r.page) };
  return { tier: 'absent', pages: [] };
}

let exact = 0, loose = 0, printed = 0, pageUnchecked = 0, hyph = 0, letters = 0, unverified = 0;
const bad = [], looseList = [], printedList = [], lettersList = [], unverifiedList = [];

for (const c of candidates) {
  c.quote = decodeEntities(c.quote); // 引文可能连同实体一起抄下来
  const rels = (Array.isArray(c.files) && c.files.length ? c.files : [c.file]).filter((f) => f && /pages\.jsonl$/.test(f));
  const plain = rels.length === 0;

  if (plain) {
    // 未分页的源（EPUB 章节、Markdown）：只能全文找
    const src = readSrc(c.file);
    if (src === null) { bad.push({ ...c, why: '源文件不存在' }); continue; }
    const hay = [src, src.replace(/\\n/g, '\n'), src.replace(/\\"/g, '"')];
    if (hay.some((h) => collapse(h).includes(collapse(c.quote)))) { exact++; continue; }
    if (args.includes('--loose') && hay.some((h) => looseNorm(h).includes(looseNorm(c.quote)))) {
      loose++; looseList.push(c); continue;
    }
    bad.push({ ...c, why: '未命中' });
    continue;
  }

  const n = locPage(c.loc);
  const verdicts = [];
  for (const rel of rels) {
    const recs = readPages(rel);
    if (!recs) continue;
    verdicts.push({ rel, ...matchInPages(recs, c.quote) });
  }
  if (!verdicts.length) { bad.push({ ...c, why: '源文件不存在' }); continue; }

  const on = (v) => (n ? v.pages.includes(n) : true);
  const hitExact = verdicts.find((v) => v.tier === 'exact' && on(v));
  if (hitExact) { exact++; if (!n) pageUnchecked++; if (hitExact.hyphen) hyph++; continue; }

  if (n) {
    const asPrinted = verdicts.find((v) => v.tier === 'exact' && (v.printed || []).includes(n) && !v.pages.includes(n));
    if (asPrinted) { printed++; printedList.push({ ...c, rel: asPrinted.rel, pdfPage: asPrinted.pages[0] }); continue; }
  }

  const hitLoose = verdicts.find((v) => v.tier === 'loose');
  if (hitLoose) { loose++; looseList.push({ ...c, rel: hitLoose.rel, where: hitLoose.pages }); continue; }

  const hitLetters = verdicts.find((v) => v.tier === 'letters');
  if (hitLetters) {
    if (!n || hitLetters.pages.includes(n)) { letters++; lettersList.push({ ...c, rel: hitLetters.rel, where: hitLetters.pages }); continue; }
    bad.push({ ...c, why: `页码不符（引文实际在 PDF 第 ${hitLetters.pages.join('/')} 页）` });
    continue;
  }

  const anyExact = verdicts.find((v) => v.tier === 'exact');
  if (anyExact) { bad.push({ ...c, why: `页码不符（引文实际在 PDF 第 ${anyExact.pages.join('/')} 页）` }); continue; }
  // 找不到，但这条原子还引了分页之外的来源（WCAG/HIG 网页、skill 文档等）：
  // 引文可能出自那些源，本工具无从判定——单列「不可核」，不算失败也不算通过。
  if (Array.isArray(c.unpaginated) && c.unpaginated.length) {
    unverified++; unverifiedList.push({ ...c, refs: c.unpaginated }); continue;
  }
  bad.push({ ...c, why: '未命中' });
}

if (args.includes('--json')) {
  console.log(JSON.stringify({
    total: candidates.length, exact, loose, letters, printed, pageUnchecked, hyph, unverified, fail: bad.length,
    bad, looseList, lettersList, printedList, unverifiedList,
  }, null, 1));
  process.exit(bad.length || loose || (printed && !allowPrinted) ? 1 : 0);
}

const line = (c, tag) => `${tag} ${c.book} ${c.loc} :: ${c.quote.slice(0, 50)}`;
console.log(`检查 ${candidates.length} 条：exact ${exact} / loose ${loose} / 只差连字符 ${letters} / PRINTED ${printed} / 不可核 ${unverified} / FAIL ${bad.length}` +
  (pageUnchecked ? `（其中 ${pageUnchecked} 条是章节式 loc，无从校页）` : '') +
  (hyph ? `；${hyph} 条靠"跨行断字拼回"命中（正常，不是错）` : ''));
for (const c of looseList) console.log(line(c, 'LOOSE') + (c.where ? `  (在 PDF 第 ${c.where.join('/')} 页)` : ''));
for (const c of lettersList) console.log(line(c, 'HYPH ') + (c.where ? `  (字母逐字相同，仅连字符/标点不同；在 PDF 第 ${c.where.join('/')} 页)` : ''));
for (const c of printedList) console.log(line(c, 'PRINT') + `  -> 应写 p.${c.pdfPage}（PDF 页）`);
for (const c of bad) console.log(line(c, 'FAIL ') + `  (${c.why})`);
if (bad.length) { console.error('\n有引文未通过逐字核对（或页码对不上），不得进入原子。'); process.exit(1); }
if (loose) { console.error('\n有引文只在宽归一化下命中，标点与原文不一致，需改回原文。'); process.exit(1); }
if (printed && !allowPrinted) { console.error('\n有引文的 loc 写成了书上印的页码，按约定应写 PDF 页序号（--allow-printed 可放行）。'); process.exit(1); }
console.log('全部逐字命中，页码一致。');
