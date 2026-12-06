#!/usr/bin/env node
// qa.mjs — phase-1 acceptance check (A1–A6). Prints PASS/FAIL, exit 1 on any FAIL.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const slugs = ['refactoring-ui', 'inclusive-design-patterns', 'about-face-4', 'designing-interfaces'];
const results = [];
const add = (id, desc, ok, detail = '') => results.push({ id, desc, ok, detail });

// A1 text quality
for (const s of slugs) {
  const qf = path.join(root, 'extracts', s, 'quality.json');
  if (!fs.existsSync(qf)) { add('A1', `${s} text`, false, 'no quality.json'); continue; }
  const q = JSON.parse(fs.readFileSync(qf, 'utf8'));
  const ratio = q.pages ? (q.thinPages?.length || 0) / q.pages : 1;
  add('A1', `${s} chars/page ≥200`, q.charsPerPage >= 200, `${q.charsPerPage}/page, thin ${q.thinPages?.length || 0}/${q.pages}`);
  // Visual books legitimately have full-page images; require ≥75% text pages.
  add('A1b', `${s} text pages ≥75%`, ratio <= 0.25, `${((1 - ratio) * 100).toFixed(1)}%`);
}

// A2 page renders
for (const s of slugs) {
  const metaF = path.join(root, 'extracts', s, 'meta.json');
  if (!fs.existsSync(metaF)) { add('A2', `${s} renders`, false, 'no meta.json'); continue; }
  const m = JSON.parse(fs.readFileSync(metaF, 'utf8'));
  const dir = path.join(root, 'extracts', s, 'pages');
  const n = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.webp')).length : 0;
  add('A2', `${s} page images`, n >= m.extractedPages, `${n}/${m.extractedPages}`);
}

// A3 metadata
for (const s of slugs) {
  const metaF = path.join(root, 'extracts', s, 'meta.json');
  const m = fs.existsSync(metaF) ? JSON.parse(fs.readFileSync(metaF, 'utf8')) : null;
  add('A3', `${s} sha256`, !!(m && /^[0-9a-f]{64}$/.test(m.sha256)), m ? m.sha256.slice(0, 12) : 'missing');
}

// A4 vendor
const manifest = path.join(root, 'vendor', 'MANIFEST.md');
const rows = fs.existsSync(manifest) ? fs.readFileSync(manifest, 'utf8').split('\n').filter((l) => l.startsWith('| ') && !l.includes('---') && !l.includes('repo |')).length : 0;
add('A4', 'vendor repos ≥10', rows >= 10, `${rows} rows`);
const vendorDirs = fs.existsSync(path.join(root, 'vendor')) ? fs.readdirSync(path.join(root, 'vendor'), { withFileTypes: true }).filter((d) => d.isDirectory()) : [];
let licOk = 0;
for (const d of vendorDirs) {
  const vf = path.join(root, 'vendor', d.name, 'VENDOR.json');
  if (fs.existsSync(vf)) { const v = JSON.parse(fs.readFileSync(vf, 'utf8')); if (v.license && v.sha) licOk++; }
}
add('A4b', 'vendor license+sha', licOk >= 10, `${licOk}/${vendorDirs.length}`);

// A5 notes + quote match
const norm = (s) => String(s || '').replace(/[\u2018\u2019\u201c\u201d]/g, "'").replace(/[\u2013\u2014]/g, '-').replace(/\s+/g, ' ').replace(/([a-z])-\s+([a-z])/g, '$1$2').trim().toLowerCase();
let total = 0, matched = 0, noteFiles = 0;
for (const s of slugs) {
  const nd = path.join(root, 'extracts', s, 'notes');
  if (!fs.existsSync(nd)) continue;
  const files = fs.readdirSync(nd).filter((f) => f.endsWith('.jsonl'));
  if (!files.length) continue;
  const pages = new Map();
  const pf = path.join(root, 'extracts', s, 'text', 'pages.jsonl');
  for (const line of fs.readFileSync(pf, 'utf8').split('\n')) { if (!line.trim()) continue; try { const o = JSON.parse(line); pages.set(o.page, o.text); } catch {} }
  for (const f of files) {
    noteFiles++;
    for (const line of fs.readFileSync(path.join(nd, f), 'utf8').split('\n')) {
      if (!line.trim()) continue;
      let e; try { e = JSON.parse(line); } catch { continue; }
      if (!e.quote) continue;
      total++;
      const q = norm(e.quote);
      let ok = false;
      for (const p of [e.page, e.page - 1, e.page + 1]) { const t = norm(pages.get(p)); if (t && t.includes(q)) { ok = true; break; } }
      if (ok) matched++;
    }
  }
}
const rate = total ? (matched / total) * 100 : 0;
add('A5', 'notes quote match ≥90%', total > 0 && rate >= 90, `${matched}/${total} = ${rate.toFixed(1)}%, ${noteFiles} files`);

// A6 source map
const sm = path.join(root, 'docs', 'sources-map.md');
add('A6', 'sources-map exists', fs.existsSync(sm), fs.existsSync(sm) ? `${fs.statSync(sm).size}b` : 'missing');

// A7–A9 知识层与产出层的闸门必须自己能跑通
const run = (args) => {
  try {
    const out = execFileSync(process.execPath, args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    return { ok: true, out };
  } catch (e) {
    return { ok: false, out: (e.stdout || '') + (e.stderr || '') };
  }
};
const lint = run(['tools/lint-atlas.mjs']);
add('A7', 'atlas lint 0 error', lint.ok, lint.ok ? (lint.out.match(/(\d+) 个唯一 ID/)?.[0] || 'ok') : 'lint failed');
const va = run(['tools/verify-atoms.mjs']);
const vline = va.out.split('\n').find((l) => l.includes('verified')) || '';
add('A8', 'atom evidence verified', va.ok, vline.trim().replace(/\s+/g, ' ') || (va.ok ? 'ok' : 'mismatch'));
const bc = run(['tools/build-atlas.mjs', '--check']);
add('A9', 'build within token budgets', bc.ok, bc.out.trim().split('\n')[0] || '');

const w = Math.max(...results.map((r) => r.desc.length));
console.log('\nID   STATUS  CHECK' + ' '.repeat(w - 5) + '  DETAIL');
for (const r of results) console.log(`${r.id.padEnd(4)} ${r.ok ? ' PASS ' : ' FAIL '}  ${r.desc.padEnd(w)}  ${r.detail}`);
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
