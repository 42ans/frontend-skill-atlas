#!/usr/bin/env node
// pdf-extract.mjs — page-accurate text + page images from PDFs, for source citation.
// Uses pdfjs-dist (Apache-2.0) and @napi-rs/canvas (MIT). No OCR: if a PDF has no
// text layer, this reports a quality failure instead of pretending.
//
//   node tools/pdf-extract.mjs <pdf> --out extracts/<slug> [--pages 1-40] [--probe]
//        [--dpi 110] [--no-render] [--embedded-images] [--force]
//        [--folio-only] [--page-offset N]
//
// 印刷页码 ≠ PDF 页序号。已实测：Design Systems 差 1、Form Design Patterns 差 2、
// Maturing Design Systems 差 0。原子里的 `loc: p.57` 指的是**书上印的 57**，
// 而 PDF 里那页是第 58 页；按 PDF 序号引就是错一页，且逐字校对查不出来（它全文搜）。
// 所以抽取时把两套编号都记下：`page`（PDF 序号）+ `printed`（书上印的）。
// `--folio-only` 只测偏移不抽文本，用来巡检已入库的书。
//
// Outputs:
//   text/pages.jsonl   {page, printed, chars, text}
//   text/full.md       page-marked full text
//   toc.json           outline when present
//   pages/NNNN.webp    rendered page
//   images/            embedded images (opt-in)
//   meta.json          sha256, pages, tool versions, timing
//   quality.json       per-page char stats, suspicious pages

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const argv = process.argv.slice(2);
const src = argv[0];
const flag = (n, d = null) => { const i = argv.indexOf('--' + n); if (i < 0) return d; const v = argv[i + 1]; return v && !v.startsWith('--') ? v : true; };
const has = (n) => argv.includes('--' + n);
if (!src || !fs.existsSync(src)) { console.error('usage: node tools/pdf-extract.mjs <pdf> --out <dir>'); process.exit(1); }
const outDir = path.resolve(String(flag('out', 'extracts/' + path.basename(src, '.pdf').toLowerCase().replace(/[^a-z0-9]+/g, '-'))));
const probe = has('probe');
const render = !has('no-render');
const embedded = has('embedded-images');
const dpi = Number(flag('dpi', 110));
const force = has('force');
const range = String(flag('pages', ''));
const folioOnly = has('folio-only');
const offsetFlag = flag('page-offset', null);

const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
const t0 = Date.now();
const buf = fs.readFileSync(src);
const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
const doc = await pdfjs.getDocument({
  data: new Uint8Array(buf),
  useSystemFonts: false,
  isEvalSupported: false,
  disableFontFace: true,
}).promise;
const total = doc.numPages;

// page selection: "1-40" or "1,3,5" or all
let pagesToDo = [];
if (range && range !== 'all') {
  for (const part of range.split(',')) {
    const m = part.match(/^(\d+)-(\d+)$/);
    if (m) for (let p = +m[1]; p <= +m[2] && p <= total; p++) pagesToDo.push(p);
    else if (/^\d+$/.test(part)) pagesToDo.push(+part);
  }
  pagesToDo = [...new Set(pagesToDo)].sort((a, b) => a - b);
} else {
  pagesToDo = Array.from({ length: total }, (_, i) => i + 1);
}
if (probe) pagesToDo = [...new Set([1, Math.ceil(total / 2), total])];

function textFrom(items) {
  let out = '';
  let prevX = null, prevY = null, prevW = 0;
  for (const it of items) {
    if (!('str' in it)) continue;
    const x = it.transform?.[4] ?? 0, y = it.transform?.[5] ?? 0;
    const size = Math.abs(it.transform?.[0] ?? 10) || 10;
    if (prevY !== null) {
      if (Math.abs(y - prevY) > size * 0.6) out += '\n';
      else if (prevX !== null && x - (prevX + prevW) > size * 0.25) out += ' ';
    }
    out += it.str;
    prevX = x; prevY = y; prevW = it.width ?? 0;
    if (it.hasEOL) { out += '\n'; prevX = prevY = null; }
  }
  return out.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

// ---- 印刷页码偏移 -------------------------------------------------------------
// 书眉常把页码和标题粘在一起（"57Design Principles"），也可能独占一行（"57"）。
// 两端各取候选，算 (PDF 序号 - 候选页码) 的众数；票数或占比不够就当没有证据。
function linesOf(items) {
  const lines = [];
  let cur = '';
  let lastY = null;
  for (const it of items) {
    if (!('str' in it)) continue;
    const y = it.transform?.[5];
    if (lastY !== null && Math.abs(y - lastY) > 2) { if (cur.trim()) lines.push(cur.trim()); cur = ''; }
    cur += it.str;
    lastY = y;
  }
  if (cur.trim()) lines.push(cur.trim());
  return lines;
}

function folioCandidates(line) {
  const raw = line?.trim();
  if (!raw || raw.length > 60) return [];
  // 有些书把页码逐字排版，抽出来是「1 4 2 փ CHART TYPES」（Better Data Visualizations 实测），
  // 只取第一位会得到 1，偏移票数因此散掉。先把开头被空格拆开的 2–3 位数字合回去。
  const s = raw
    .replace(/^(\d)\s(\d)\s(\d)(?=\D|$)/, '$1$2$3')
    .replace(/^(\d)\s(\d)(?=\D|$)/, '$1$2');
  let m = s.match(/^(\d{1,3})(?=[A-Za-z\u4e00-\u9fff])/);
  if (m) return /^(https?:|www\.)/i.test(s.slice(m[1].length)) ? [] : [+m[1]];
  m = s.match(/^(\d{1,3})$/);
  if (m) return [+m[1]];
  m = s.match(/^(\d{1,3})\s/);
  if (m && !/^\d{1,3}\s+https?:/i.test(s)) return [+m[1]];
  // 右页书眉把页码放在行尾（「TABLES 329」）：要求整行短、且不是句子结尾的标点，
  // 否则会把「…see page 5」这类正文当页码。误检由 detectFolio 的票数与占比兜住。
  m = s.match(/(?:^|\s)(\d{1,3})$/);
  if (m && s.length <= 40 && !/[.!?,;:]/.test(s)) return [+m[1]];
  return [];
}

async function sampleFolio(doc, total, sample, wide) {
  const lo = Math.max(3, Math.floor(total * 0.08));
  const hi = Math.max(lo + 1, Math.floor(total * 0.92));
  const step = Math.max(1, Math.floor((hi - lo) / sample));
  const rows = [];
  for (let p = lo; p <= hi && rows.length < sample; p += step) {
    let items;
    try {
      items = (await (await doc.getPage(p)).getTextContent()).items;
    } catch { continue; }
    const lines = linesOf(items);
    // 窄窗只看首两行/末两行（书眉书脚）。宽搜看整页：有的书页码单独成行，
    // 但页脚被水印占着（Web Form Design 实测：真值 +28，窄窗判成「无证据」→ 被当成 0）。
    const pool = wide ? lines : [lines[0], lines[1], lines[lines.length - 1], lines[lines.length - 2]];
    rows.push({ page: p, cand: [...new Set(pool.flatMap(folioCandidates))] });
  }
  return rows;
}

function tally(rows, minVotes = 5, minShare = 0.7) {
  const vote = new Map();
  for (const r of rows) for (const c of r.cand) {
    const d = r.page - c;
    if (d >= 0 && d <= 60) vote.set(d, (vote.get(d) || 0) + 1);
  }
  const sorted = [...vote.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0]);
  const [offset, votes] = sorted[0] ?? [0, 0];
  const evidence = rows.filter((r) => r.cand.length);
  const hit = evidence.filter((r) => r.cand.includes(r.page - offset)).length;
  // 分母只用"有页码线索的页"：没有书眉的页是弃权，不是反对票。
  const share = +(hit / (evidence.length || 1)).toFixed(2);
  const ok = votes >= minVotes && share >= minShare;
  return { offset: ok ? offset : 0, confidence: ok ? (share >= 0.9 ? 'high' : 'medium') : 'none', votes, sampled: rows.length, evidence: evidence.length, share, rows };
}

async function detectFolio(doc, total, sample = 16) {
  const narrow = tally(await sampleFolio(doc, total, sample, false));
  if (narrow.confidence !== 'none') return { ...narrow, window: 'edges' };
  // 窄窗没结论才宽搜，且要求更高（整页会捞到正文数字，票数与占比都得硬）。
  const wide = tally(await sampleFolio(doc, total, sample, true), 8, 0.8);
  if (wide.confidence !== 'none') return { ...wide, window: 'page' };
  return { ...narrow, window: narrow.evidence ? 'edges' : 'none' };
}

const pages = [];
const qualityPages = [];

const folio = offsetFlag !== null && offsetFlag !== true
  ? { offset: Number(offsetFlag), confidence: 'flag', votes: 0, sampled: 0, share: 1 }
  : await detectFolio(doc, total);
if (folioOnly) {
  console.log(JSON.stringify({ file: path.basename(src), pages: total, ...folio, rows: undefined }, null, 2));
  process.exit(0);
}
if (folio.offset) {
  console.log(`folio: 印刷页码 = PDF 序号 - ${folio.offset}（${folio.confidence}，${folio.votes}/${folio.sampled} 页证据）`);
} else if (folio.confidence === 'none') {
  console.log('folio: 没找到书眉页码证据，按 0 处理（printed == page，属假设不是测量）');
}
let canvasMod = null;
if (render) { try { canvasMod = await import('@napi-rs/canvas'); } catch (e) { console.warn('WARN canvas unavailable, page render skipped:', e.message); } }

fs.mkdirSync(path.join(outDir, 'text'), { recursive: true });
if (render && canvasMod) fs.mkdirSync(path.join(outDir, 'pages'), { recursive: true });
if (embedded) fs.mkdirSync(path.join(outDir, 'images'), { recursive: true });

const seenImgs = new Set();
for (const p of pagesToDo) {
  const page = await doc.getPage(p);
  const tc = await page.getTextContent();
  const text = textFrom(tc.items);
  pages.push({ page: p, printed: p - folio.offset, chars: text.length, text });

  const nonAscii = (text.match(/[^\x00-\x7f]/g) || []).length;
  const weird = (text.match(/[\uFFFD\u0000-\u0008]/g) || []).length;
  qualityPages.push({ page: p, chars: text.length, nonAsciiRatio: text.length ? +(nonAscii / text.length).toFixed(3) : 0, weird });

  if (render && canvasMod && !probe) {
    const scale = dpi / 72;
    const vp = page.getViewport({ scale });
    const canvas = canvasMod.createCanvas(Math.ceil(vp.width), Math.ceil(vp.height));
    const ctx = canvas.getContext('2d');
    const task = page.render({ canvasContext: ctx, viewport: vp, canvas });
    if (task?.promise) await task.promise; else await task;
    const file = path.join(outDir, 'pages', String(p).padStart(4, '0') + '.webp');
    fs.writeFileSync(file, canvas.toBuffer('image/webp', 80));
  }

  if (embedded && !probe) {
    try {
      const ops = await page.getOperatorList();
      for (let i = 0; i < ops.fnArray.length; i++) {
        if (ops.fnArray[i] !== pdfjs.OPS.paintImageXObject) continue;
        const name = ops.argsArray[i][0];
        const img = page.objs.get(name);
        if (!img?.data || !img.width) continue;
        const key = `${img.width}x${img.height}:${crypto.createHash('sha1').update(Buffer.from(img.data)).digest('hex')}`;
        if (seenImgs.has(key)) continue;
        seenImgs.add(key);
        const c = canvasMod.createCanvas(img.width, img.height);
        const cx = c.getContext('2d');
        const id = cx.createImageData(img.width, img.height);
        if (img.kind === 3 || img.data.length === img.width * img.height * 4) id.data.set(img.data);
        else for (let k = 0, j = 0; k < img.width * img.height; k++) { id.data[j++] = img.data[k * 3]; id.data[j++] = img.data[k * 3 + 1]; id.data[j++] = img.data[k * 3 + 2]; id.data[j++] = 255; }
        cx.putImageData(id, 0, 0);
        fs.writeFileSync(path.join(outDir, 'images', `p${String(p).padStart(4, '0')}-${seenImgs.size}.png`), c.toBuffer('image/png'));
      }
    } catch (e) { /* best-effort */ }
  }
  process.stdout.write(`\r${p}/${pagesToDo.length}`);
}

const chars = pages.reduce((a, b) => a + b.chars, 0);
const thin = qualityPages.filter((q) => q.chars < 200).map((q) => q.page);
const weirdPages = qualityPages.filter((q) => q.weird > 0 || q.nonAsciiRatio > 0.5 && q.chars > 50).map((q) => q.page);
const quality = {
  pages: pagesToDo.length, totalPages: total, chars, charsPerPage: +(chars / (pages.length || 1)).toFixed(1),
  thinPages: thin, suspiciousPages: weirdPages,
  warnings: [
    ...(thin.length > pages.length * 0.05 ? [`${thin.length} pages < 200 chars`] : []),
    ...(weirdPages.length ? [`${weirdPages.length} pages with encoding anomalies`] : []),
  ],
};

if (!probe && !force) {
  if (fs.existsSync(path.join(outDir, 'meta.json'))) {
    console.log('\nskip (exists, use --force):', outDir); process.exit(0);
  }
}
fs.writeFileSync(path.join(outDir, 'text', 'pages.jsonl'), pages.map((p) => JSON.stringify(p)).join('\n') + '\n', 'utf8');
fs.writeFileSync(path.join(outDir, 'text', 'full.md'), pages.map((p) => `\n\n=== [page ${p.page}${folio.offset ? ` · p.${p.printed}` : ''}] ===\n\n${p.text}`).join(''), 'utf8');
try {
  const outline = await doc.getOutline();
  if (outline) fs.writeFileSync(path.join(outDir, 'toc.json'), JSON.stringify(outline, null, 2), 'utf8');
} catch {}
fs.writeFileSync(path.join(outDir, 'quality.json'), JSON.stringify(quality, null, 2), 'utf8');
fs.writeFileSync(path.join(outDir, 'meta.json'), JSON.stringify({
  source: src, sha256, pages: total, extractedPages: pagesToDo.length,
  folio: { offset: folio.offset, confidence: folio.confidence, votes: folio.votes, sampled: folio.sampled, share: folio.share },
  tool: { pdfjs: pdfjs.version, node: process.version }, dpi: render ? dpi : null,
  render: !!(render && canvasMod), embeddedImages: embedded, elapsedMs: Date.now() - t0,
  generatedAt: new Date().toISOString(),
}, null, 2), 'utf8');

console.log(`\nDONE ${path.basename(src)} pages=${pagesToDo.length}/${total} chars=${chars} chars/page=${quality.charsPerPage} thin=${thin.length} -> ${outDir}`);
if (probe) console.log(JSON.stringify(quality, null, 2));
