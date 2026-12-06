#!/usr/bin/env node
// render-pages.mjs — 把 PDF 的指定页渲染成 PNG，供没有文本层（扫描件）的书做 OCR 或人工目验。
//
//   node tools/render-pages.mjs <pdf> --out <dir> [--pages 1-40] [--dpi 200] [--force]
//
// 输出：<dir>/NNNN.png
// 与 pdf-extract.mjs 的分工：那个负责有无文本层的书，这个专门对付扫描件。

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);

// JBIG2 扫描件（Tufte 就是）：pdf.js 6 的 JBIG2 解码在 WASM 里，Node 下不给 wasmUrl 就
// 「JBig2 failed to initialize」，扫描页**整页渲染成白纸**——不是报错，是静默产出空格状物。
// 这里指到 node_modules/pdfjs-dist/wasm/。注意 Node 的 fetch 不认 file://，所以 wasm 这次
// 加载必然失败，pdf.js 随即退到同目录的 `jbig2_nowasm_fallback.js`（纯 JS 解码器），效果一样。
const wasmDir = path.join(path.dirname(require.resolve('pdfjs-dist/legacy/build/pdf.mjs')), '..', '..', 'wasm');

const argv = process.argv.slice(2);
const src = argv[0];
const flag = (n, d = null) => { const i = argv.indexOf('--' + n); if (i < 0) return d; const v = argv[i + 1]; return v && !v.startsWith('--') ? v : true; };
const has = (n) => argv.includes('--' + n);
if (!src || !fs.existsSync(src)) { console.error('usage: node tools/render-pages.mjs <pdf> --out <dir> [--pages 1-40] [--dpi 200]'); process.exit(1); }

const outDir = path.resolve(String(flag('out', 'extracts/' + path.basename(src, '.pdf').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '/pages')));
const dpi = Number(flag('dpi', 200));
const force = has('force');
const range = String(flag('pages', ''));

const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
const canvasMod = await import('@napi-rs/canvas');

const doc = await pdfjs.getDocument({
  data: new Uint8Array(fs.readFileSync(src)),
  useSystemFonts: false,
  isEvalSupported: false,
  disableFontFace: true,
  wasmUrl: pathToFileURL(wasmDir).href + '/',
}).promise;
const total = doc.numPages;

let pages = [];
if (range && range !== 'all') {
  for (const part of range.split(',')) {
    const m = part.match(/^(\d+)-(\d+)$/);
    if (m) for (let p = +m[1]; p <= +m[2] && p <= total; p++) pages.push(p);
    else if (/^\d+$/.test(part)) pages.push(+part);
  }
  pages = [...new Set(pages)].sort((a, b) => a - b).filter((p) => p >= 1 && p <= total);
} else {
  pages = Array.from({ length: total }, (_, i) => i + 1);
}

fs.mkdirSync(outDir, { recursive: true });
const scale = dpi / 72;
let done = 0, skipped = 0;
// 白纸哨兵：一页 200dpi 正文压出来通常 100–600 KB，纯白页只有 10–20 KB。
// 2026-11-27 Tufte 那次，JBIG2 解不开的 102 页全部静默渲染成白纸——工具「成功」退出，
// OCR 之后才发现半本书是空的。宁可多报一句，也不要再让整本书半空。
const tiny = [];
for (const p of pages) {
  const file = path.join(outDir, String(p).padStart(4, '0') + '.png');
  if (!force && fs.existsSync(file)) { skipped++; continue; }
  const page = await doc.getPage(p);
  const vp = page.getViewport({ scale });
  const canvas = canvasMod.createCanvas(Math.ceil(vp.width), Math.ceil(vp.height));
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const task = page.render({ canvasContext: ctx, viewport: vp, canvas });
  if (task?.promise) await task.promise; else await task;
  const buf = canvas.toBuffer('image/png');
  fs.writeFileSync(file, buf);
  if (buf.length < 25000) tiny.push(p);
  done++;
  process.stdout.write(`\r${done}/${pages.length}`);
}
console.log(`\nDONE rendered=${done} skipped=${skipped} dpi=${dpi} total=${total} -> ${outDir}`);
if (tiny.length) {
  const share = ((tiny.length / Math.max(done, 1)) * 100).toFixed(0);
  console.warn(`WARN ${tiny.length} 页几乎是空白（${share}%）：${tiny.slice(0, 12).join(',')}${tiny.length > 12 ? ' …' : ''}`);
  console.warn('     零星几页可能是真空白页；成批出现多半是解码失败（JBIG2/JPX），先抽查几页再 OCR。');
}
