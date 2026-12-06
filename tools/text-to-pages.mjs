#!/usr/bin/env node
/**
 * text-to-pages.mjs — 把非 PDF 的原始资料（Markdown / HTML / 纯文本）切成可引用的“页”。
 *
 * 为什么需要：笔记与原子都靠 `page` 字段核对引文，而规范、网页版书没有页码。
 * 这里按段落聚成 ~1800 字符一页，产出与 PDF 抽取一致的结构：
 *   extracts/<slug>/text/pages.jsonl   {page, chars, text}
 *   extracts/<slug>/text/full.md
 *   extracts/<slug>/meta.json
 *
 * 用法：
 *   node tools/text-to-pages.mjs <slug> <file-or-dir> [...more] [--glob=*.md]
 */
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const slug = args[0];
const inputs = args.filter((a, i) => i > 0 && !a.startsWith('--'));
if (!slug || !inputs.length) {
  console.error('usage: node tools/text-to-pages.mjs <slug> <file-or-dir|file...> [--glob=*.md]');
  process.exit(2);
}
const glob = (args.find((a) => a.startsWith('--glob=')) || '').split('=')[1] || '*.md';

const collect = (p) => {
  if (!fs.existsSync(p)) return [];
  const st = fs.statSync(p);
  if (st.isFile()) return [p];
  const out = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const q = path.join(d, e.name);
      if (e.isDirectory()) walk(q);
      else {
        const re = new RegExp('^' + glob.replace('.', '\\.').replace('*', '.*') + '$', 'i');
        if (re.test(e.name) && (e.name.endsWith('.md') || e.name.endsWith('.html') || e.name.endsWith('.txt'))) out.push(q);
      }
    }
  };
  walk(p);
  return out.sort();
};

const stripHtml = (s) => s
  .replace(/<script[\s\S]*?<\/script>/gi, '')
  .replace(/<style[\s\S]*?<\/style>/gi, '')
  .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, '\n')
  .replace(/<br\s*\/?>/gi, '\n')
  .replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');

const files = inputs.flatMap(collect);
if (!files.length) { console.error('没有找到输入文件'); process.exit(1); }

const parts = [];
for (const f of files) {
  let t = fs.readFileSync(f, 'utf8');
  if (f.endsWith('.html') || f.endsWith('.htm')) t = stripHtml(t);
  t = t.replace(/\r\n/g, '\n').trim();
  if (t.length < 80) continue;
  parts.push(`\n\n<!-- ${path.basename(f)} -->\n\n${t}`);
}

const full = parts.join('\n');
const paras = full.split(/\n{2,}/).filter((p) => p.trim());
const pages = [];
let buf = '';
let n = 1;
for (const p of paras) {
  if (buf.length + p.length + 2 > 1800 && buf) { pages.push({ page: n++, chars: buf.length, text: buf.trim() }); buf = ''; }
  buf += p + '\n\n';
}
if (buf.trim()) pages.push({ page: n++, chars: buf.length, text: buf.trim() });

const out = path.join('extracts', slug);
fs.mkdirSync(path.join(out, 'text'), { recursive: true });
fs.writeFileSync(path.join(out, 'text', 'pages.jsonl'), pages.map((x) => JSON.stringify(x)).join('\n') + '\n', 'utf8');
fs.writeFileSync(path.join(out, 'text', 'full.md'), full, 'utf8');
fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify({
  slug, sources: files.map((f) => f.split(path.sep).join('/')), files: files.length,
  chars: full.length, pages: pages.length, syntheticPagination: true,
}, null, 2), 'utf8');

console.log(`✓ ${slug}: ${files.length} 个文件 / ${pages.length} 页 / ${full.length} 字符`);
