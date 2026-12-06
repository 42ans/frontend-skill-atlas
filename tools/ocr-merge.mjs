#!/usr/bin/env node
// ocr-merge.mjs — 把 ocr/NNNN.txt 按页序拼成一份带页标记的 Markdown，供人/代理顺序阅读与检索。
//
//   node tools/ocr-merge.mjs <ocr 目录> --out <file.md> [--pages 226-292]
//
// 做两件事：
//   1. 去掉 OCR 在汉字之间插的空格（"语 法 修 辞" → "语法修辞"），但保留西文单词间的空格；
//   2. 每页前加 `=== [page NNNN] ===`，保证任何引文都能回到具体页。
// 注意：这是**检索索引**，不是校勘本。引文定稿前必须看渲染图。

import fs from 'node:fs';
import path from 'node:path';

const argv = process.argv.slice(2);
const dir = argv.find((a) => !a.startsWith('--'));
if (!dir || !fs.existsSync(dir)) { console.error('usage: node tools/ocr-merge.mjs <ocr-dir> --out <file.md> [--pages 1-100]'); process.exit(2); }
const out = (argv.find((a) => a.startsWith('--out=')) || '').split('=')[1]
  || (() => { const i = argv.indexOf('--out'); return i >= 0 ? argv[i + 1] : null; })();
if (!out) { console.error('missing --out'); process.exit(2); }
const range = (() => { const i = argv.indexOf('--pages'); return i >= 0 ? argv[i + 1] : null; })();

const CJK = '[\\u3000-\\u303f\\u3400-\\u4dbf\\u4e00-\\u9fff\\uff00-\\uffef]';
const tidy = (s) => s
  .replace(new RegExp(`(${CJK})\\s+`, 'g'), '$1')
  .replace(new RegExp(`\\s+(${CJK})`, 'g'), '$1')
  .replace(new RegExp(`(${CJK})\\s+(${CJK})`, 'g'), '$1$2')
  .replace(/[ \t]+$/gm, '');

let lo = 1, hi = Infinity;
if (range) { const m = range.match(/^(\d+)-(\d+)$/); if (m) { lo = +m[1]; hi = +m[2]; } else if (/^\d+$/.test(range)) { lo = hi = +range; } }

const files = fs.readdirSync(dir).filter((f) => /^\d+\.txt$/.test(f)).sort();
const parts = [];
let used = 0;
for (const f of files) {
  const n = parseInt(f, 10);
  if (n < lo || n > hi) continue;
  const text = tidy(fs.readFileSync(path.join(dir, f), 'utf8')).trim();
  if (!text) continue;
  parts.push(`\n\n=== [page ${String(n).padStart(4, '0')}] ===\n\n${text}`);
  used++;
}
fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });

// --jsonl：同时写一份 text/pages.jsonl，让 verify-atoms 能把扫描书的引文也核一遍。
// 注意这是**OCR 文本**：核对通过只证明引文没抄错，不证明 OCR 没认错字。
const jsonlOut = (() => { const i = argv.indexOf('--jsonl'); return i >= 0 ? argv[i + 1] : null; })();
if (jsonlOut) {
  const rows = [];
  for (const f of files) {
    const n = parseInt(f, 10);
    if (n < lo || n > hi) continue;
    const text = tidy(fs.readFileSync(path.join(dir, f), 'utf8')).trim();
    if (!text) continue;
    rows.push(JSON.stringify({ page: n, chars: text.length, text }));
  }
  fs.mkdirSync(path.dirname(path.resolve(jsonlOut)), { recursive: true });
  fs.writeFileSync(jsonlOut, rows.join('\n') + '\n', 'utf8');
  console.log(`wrote ${rows.length} rows -> ${jsonlOut}`);
}

fs.writeFileSync(out, parts.join('') + '\n', 'utf8');
console.log(`merged ${used} pages -> ${out} (${fs.statSync(out).size} bytes)`);
