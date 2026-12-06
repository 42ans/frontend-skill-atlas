#!/usr/bin/env node
/**
 * epub-extract.mjs — 把 EPUB 拆成逐章 Markdown 与一份全文。
 *
 * 为什么要自己写：这些书没有 PDF 版，而 EPUB 本质是 ZIP（OPF + XHTML）。
 * 只依赖内置能力，不引第三方库。
 *
 * 用法：node tools/epub-extract.mjs <book.epub> [--out=extracts/<slug>]
 * 输出：out/text/full.md、out/text/chapters/NNN.md、out/meta.json
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const src = args.find((a) => !a.startsWith('--'));
if (!src) { console.error('usage: node tools/epub-extract.mjs <book.epub> [--out=dir]'); process.exit(2); }
const slug = path.basename(src, path.extname(src)).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const outDir = (args.find((a) => a.startsWith('--out=')) || '').split('=')[1] || path.join('extracts', slug);

const tmp = path.join(process.env.TEMP || '.', `epub-${Date.now()}`);
fs.mkdirSync(tmp, { recursive: true });
const zip = path.join(tmp, 'book.zip');
fs.copyFileSync(src, zip);
// Windows 自带解压；Linux/macOS 走 unzip
if (process.platform === 'win32') {
  execFileSync('powershell', ['-NoProfile', '-Command', `Expand-Archive -Path '${zip}' -DestinationPath '${tmp}' -Force`]);
} else {
  execFileSync('unzip', ['-q', '-o', zip, '-d', tmp]);
}

const find = (re, dir = tmp) => {
  const out = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p); else if (re.test(e.name)) out.push(p);
    }
  };
  walk(dir);
  return out;
};

const opfPath = find(/\.opf$/i)[0];
if (!opfPath) { console.error('找不到 OPF'); process.exit(1); }
const opf = fs.readFileSync(opfPath, 'utf8');
const base = path.dirname(opfPath);
const grab = (re) => (opf.match(re) || [])[1] || '';

// manifest: id -> href
const manifest = new Map();
for (const m of opf.matchAll(/<item\b[^>]*>/g)) {
  const id = (m[0].match(/id="([^"]+)"/) || [])[1];
  const href = (m[0].match(/href="([^"]+)"/) || [])[1];
  if (id && href) manifest.set(id, href);
}
// spine 顺序
const spine = [...opf.matchAll(/<itemref\b[^>]*idref="([^"]+)"/g)].map((m) => m[1]);

const html2md = (html) => {
  let t = html
    .replace(/<\?xml[\s\S]*?\?>/gi, '')
    .replace(/<head[\s\S]*?<\/head>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '');
  const title = (t.match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/i) || [])[1];
  t = t
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '\n\n# $1\n\n')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '\n\n## $1\n\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '\n\n### $1\n\n')
    .replace(/<(p|div|blockquote|li)[^>]*>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&').replace(/&lt;/gi, '<').replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"').replace(/&#39;/gi, "'")
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  const cleanTitle = title ? title.replace(/<[^>]+>/g, '').trim() : '';
  return { text: t, title: cleanTitle };
};

fs.mkdirSync(path.join(outDir, 'text', 'chapters'), { recursive: true });
let n = 0;
const parts = [];
for (const id of spine) {
  const href = manifest.get(id);
  if (!href) continue;
  const p = path.join(base, decodeURIComponent(href));
  if (!fs.existsSync(p)) continue;
  const { text, title } = html2md(fs.readFileSync(p, 'utf8'));
  if (text.length < 200) continue; // 封面/版权页
  n++;
  const name = `${String(n).padStart(3, '0')}.md`;
  fs.writeFileSync(path.join(outDir, 'text', 'chapters', name), `# ${title || `章节 ${n}`}\n\n${text}\n`, 'utf8');
  parts.push(`\n\n<!-- ${name} ${title || ''} -->\n\n${text}`);
}

const meta = {
  slug,
  source: path.basename(src),
  title: grab(/<dc:title[^>]*>([^<]*)</),
  creators: [...opf.matchAll(/<dc:creator[^>]*>([^<]*)</g)].map((m) => m[1]),
  publisher: grab(/<dc:publisher[^>]*>([^<]*)</).trim(),
  date: grab(/<dc:date[^>]*>([^<]*)</),
  language: grab(/<dc:language[^>]*>([^<]*)</),
  chapters: n,
  chars: parts.join('').length,
};
fs.writeFileSync(path.join(outDir, 'meta.json'), JSON.stringify(meta, null, 2), 'utf8');
fs.writeFileSync(path.join(outDir, 'text', 'full.md'), parts.join('\n'), 'utf8');

// 切人工页：笔记需要可核对的 page 字段，EPUB 没有页码，按段落聚成 ~1800 字符一页
{
  const full = parts.join('\n').replace(/\r\n/g, '\n');
  const paras = full.split(/\n{2,}/).filter((p) => p.trim());
  const pages = [];
  let buf = '';
  let n = 1;
  for (const p of paras) {
    if (buf.length + p.length + 2 > 1800 && buf) { pages.push({ page: n++, chars: buf.length, text: buf.trim() }); buf = ''; }
    buf += p + '\n\n';
  }
  if (buf.trim()) pages.push({ page: n++, chars: buf.length, text: buf.trim() });
  fs.writeFileSync(path.join(outDir, 'text', 'pages.jsonl'), pages.map((x) => JSON.stringify(x)).join('\n') + '\n', 'utf8');
  meta.pages = pages.length;
  fs.writeFileSync(path.join(outDir, 'meta.json'), JSON.stringify(meta, null, 2), 'utf8');
}

console.log(`✓ ${meta.title || slug} — ${meta.chapters} 章 / ${meta.chars} 字符 -> ${outDir}`);
console.log(`  creators: ${meta.creators.join(', ')}  (${meta.date.slice(0, 4)})`);
