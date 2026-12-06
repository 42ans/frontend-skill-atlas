#!/usr/bin/env node
// Minimal, dependency-free documentation crawler for the LLM 前端技能图鉴.
// Purpose: build a local, LLM-readable snapshot of freely accessible design
// documentation, with every page kept as clean Markdown.
//
// Usage:
//   node tools/crawl.mjs --seed URL --prefix /path/ --out DIR [--max 200] [--mode md|html]
//
// --mode md    : the site serves raw markdown by appending ".md" (Apple HIG).
// --mode html  : each page is fetched as HTML and reduced to Markdown.
// --mode auto  : try ".md" first, fall back to html.
//
// The crawler stays inside --prefix, is polite (serial, small delay), and never
// touches URLs that look like assets. All fetched files keep their source URL
// in front-matter so provenance survives.

import fs from 'node:fs';
import path from 'node:path';

const args = new Map();
for (let i = 2; i < process.argv.length; i += 2) args.set(process.argv[i].replace(/^--/, ''), process.argv[i + 1]);
const seed = args.get('seed');
const prefix = args.get('prefix');
const outDir = path.resolve(args.get('out') || '.');
const maxPages = Number(args.get('max') || 200);
const mode = args.get('mode') || 'auto';
const delayMs = Number(args.get('delay') || 350);
if (!seed || !prefix || !outDir) { console.error('missing required args'); process.exit(1); }

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Frontend-Skill-Atlas/0.1 (personal research crawl)';
const origin = new URL(seed).origin;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function norm(u) {
  const url = new URL(u, origin);
  url.hash = '';
  if (url.pathname.endsWith('/')) url.pathname = url.pathname.slice(0, -1);
  return url.toString();
}
function localPathFor(u) {
  const url = new URL(u);
  let p = decodeURIComponent(url.pathname).replace(/^\/+/, '');
  if (!p || p.endsWith('/')) p = p + 'index';
  if (!/\.(md|html?)$/i.test(p)) p += '.md';
  return path.join(outDir, p.replace(/[<>:"|?*]/g, '_'));
}

async function get(u, { accept } = {}) {
  const res = await fetch(u, { headers: { 'user-agent': UA, accept: accept || 'text/html,text/markdown;q=0.9,*/*;q=0.8' }, redirect: 'follow' });
  return { ok: res.ok, status: res.status, type: res.headers.get('content-type') || '', body: await res.text(), finalUrl: res.url };
}

// ---------- html -> markdown ----------
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', hellip: '…', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', copy: '©', reg: '®', trade: '™', middot: '·', bull: '•', times: '×', laquo: '«', raquo: '»', deg: '°', para: '¶', sect: '§', euro: '€', pound: '£', yen: '¥' };
function decode(s) {
  return s.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (m, e) => {
    if (e[0] === '#') {
      const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    return ENT[e] ?? m;
  });
}
function stripTags(s) { return decode(s.replace(/<[^>]*>/g, ' ')).replace(/[ \t\u00a0]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim(); }

function extractMain(html) {
  // remove noise
  let h = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|noscript|svg|template|iframe|nav|header|footer|form|aside)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi, (m, inner) => `\n\n## ${stripTags(inner)}\n\n`);
  const pick = [
    /<main\b[^>]*>([\s\S]*?)<\/main>/i,
    /<article\b[^>]*>([\s\S]*?)<\/article>/i,
    /<div[^>]+(?:id|class)="[^"]*(?:content|main|article|markdown)[^"]*"[^>]*>([\s\S]*?)<\/div>/i,
  ];
  for (const re of pick) { const m = h.match(re); if (m && stripTags(m[1]).length > 400) { h = m[1]; break; } }
  return h;
}

function htmlToMd(html, baseUrl) {
  let h = extractMain(html);
  const links = [];
  h = h.replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (m, href, inner) => {
    if (/^(#|mailto:|javascript:)/i.test(href)) return stripTags(inner);
    let abs;
    try { abs = new URL(decode(href), baseUrl).toString(); } catch { return stripTags(inner); }
    links.push(abs);
    const text = stripTags(inner);
    return text ? `[${text}](${abs})` : '';
  });
  h = h
    .replace(/<pre\b[^>]*>([\s\S]*?)<\/pre>/gi, (m, inner) => `\n\n\`\`\`\n${decode(inner.replace(/<[^>]*>/g, '')).trim()}\n\`\`\`\n\n`)
    .replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (m, inner) => '`' + stripTags(inner) + '`')
    .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (m, inner) => `\n- ${stripTags(inner)}`)
    .replace(/<\/?(p|div|section|li|tr|h\d|blockquote|table|ul|ol|dl|dt|dd)\b[^>]*>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/t[dh]>/gi, ' | ')
    .replace(/<[^>]+>/g, ' ');
  let text = decode(h);
  text = text.split('\n').map((l) => l.replace(/[ \t\u00a0]+/g, ' ').trim()).filter((l, i, arr) => l !== '' || (arr[i - 1] ?? '') !== '').join('\n');
  text = text.replace(/\n{3,}/g, '\n\n').trim();
  return { text, links };
}

// ---------- crawl ----------
const queue = [norm(seed)];
const seen = new Set(queue);
const saved = [];
let failures = 0;

while (queue.length && saved.length < maxPages) {
  const url = queue.shift();
  let pageUrl = url;
  let result;
  try {
    if (mode === 'md' || (mode === 'auto' && /developer\.apple\.com\/design\//.test(url))) {
      let r = await get(url + '.md', { accept: 'text/markdown' });
      if (r.ok && /markdown|text\/plain/.test(r.type)) { result = { text: r.body, links: [] }; result.md = true; }
      else if (mode === 'md') { failures++; console.error(`ERR ${r.status} ${url}.md`); continue; }
      else { r = await get(url); result = htmlToMd(r.body, r.url); }
    } else {
      const r = await get(url);
      if (!r.ok) { failures++; console.error(`ERR ${r.status} ${url}`); continue; }
      result = htmlToMd(r.body, r.url);
    }
  } catch (e) { failures++; console.error(`ERR ${e.message} ${url}`); continue; }

  let body = result.text;
  if (!body || body.length < 80) { console.error(`SKIP thin ${url}`); continue; }

  const title = (body.match(/^#\s+(.+)$/m)?.[1] || url.split('/').filter(Boolean).pop() || 'index').trim();
  const file = localPathFor(pageUrl);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const fm = `<!-- source: ${pageUrl} | fetched: ${new Date().toISOString().slice(0, 10)} | personal research snapshot, do not redistribute -->\n\n`;
  fs.writeFileSync(file, fm + body + '\n', 'utf8');
  saved.push({ url: pageUrl, file, title });

  let links = [];
  if (result.md) {
    links = [...body.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]).filter((l) => l.startsWith('/'));
  } else {
    links = result.links;
  }
  for (const l of links) {
    let abs;
    try { abs = norm(l); } catch { continue; }
    if (!abs.startsWith(origin + prefix)) continue;
    if (seen.has(abs)) continue;
    if (/\.(png|jpg|jpeg|gif|svg|webp|css|js|zip|pdf|mp4|mov)(\?|$)/i.test(abs)) continue;
    seen.add(abs);
    queue.push(abs);
  }
  process.stdout.write(`[${saved.length}/${maxPages}] ${title.slice(0, 60)}  (queue ${queue.length})\n`);
  await sleep(delayMs);
}

// index of the snapshot
const rootOut = outDir;
const indexLines = ['# Snapshot index', '', `Source root: ${origin}${prefix}`, `Pages: ${saved.length}`, ''];
for (const s of saved) indexLines.push(`- [${s.title.replace(/[\[\]]/g, '')}](${path.relative(rootOut, s.file).replace(/\\/g, '/')}) — ${s.url}`);
if (failures) indexLines.push('', `Failures: ${failures}`);
fs.writeFileSync(path.join(rootOut, '_INDEX.md'), indexLines.join('\n') + '\n', 'utf8');
console.log(`\nDONE pages=${saved.length} failures=${failures} -> ${outDir}`);
