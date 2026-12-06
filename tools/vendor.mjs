#!/usr/bin/env node
// vendor.mjs — download upstream repos as ZIPs (no git needed), keep license + provenance.
// Internal study material only; never compiled into distributable output.
//
//   node tools/vendor.mjs --list vendor/targets.json
//   node tools/vendor.mjs blader/humanizer
//   options: --ref main --keep-binaries --max-bytes 2097152

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { unzip } from './unzip.mjs';

const argv = process.argv.slice(2);
const flag = (n, d = null) => { const i = argv.indexOf('--' + n); return i < 0 ? d : argv[i + 1]; };
const has = (n) => argv.includes('--' + n);
const maxBytes = Number(flag('max-bytes', 2 * 1024 * 1024));
const keepBinaries = has('keep-binaries');
const UA = { 'user-agent': 'frontend-skill-atlas/vendor', accept: 'application/vnd.github+json' };
const root = path.resolve('vendor');

const BIN = /\.(png|jpe?g|gif|webp|ico|pdf|zip|woff2?|ttf|otf|mp4|mov|mp3|psd|ai|sketch)$/i;

async function api(url) {
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}

async function resolveSha(repo, ref) {
  try {
    const c = await api(`https://api.github.com/repos/${repo}/commits/${ref || 'HEAD'}`);
    return c.sha;
  } catch {
    // API rate-limited: the public atom feed still exposes the commit id.
    const r = await fetch(`https://github.com/${repo}/commits/${ref || 'main'}.atom`, { headers: { 'user-agent': UA['user-agent'] } });
    if (!r.ok) throw new Error(`sha unresolved ${r.status} ${repo}`);
    const xml = await r.text();
    const m = xml.match(/Grit::Commit\/([0-9a-f]{40})/);
    if (!m) throw new Error(`sha unresolved (atom) ${repo}`);
    return m[1];
  }
}

async function downloadZip(repo, sha) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const r = await fetch(`https://codeload.github.com/${repo}/zip/${sha}`, { headers: { 'user-agent': UA['user-agent'] } });
    if (r.ok) return Buffer.from(await r.arrayBuffer());
    if (attempt === 2) throw new Error(`zip ${r.status}`);
    await new Promise((res) => setTimeout(res, 1500 * (attempt + 1)));
  }
}

function writeManifest(rows) {
  const p = path.join(root, 'MANIFEST.md');
  const head = '# Vendored upstreams\n\nInternal study material. Licenses belong to their authors; do not redistribute.\n\n| repo | ref | commit | license | files | bytes | fetched |\n| --- | --- | --- | --- | --- | --- | --- |\n';
  const body = rows.map((r) => `| ${r.repo} | ${r.ref} | ${r.sha.slice(0, 12)} | ${r.license} | ${r.files} | ${r.bytes} | ${r.date} |`).join('\n');
  fs.writeFileSync(p, head + body + '\n', 'utf8');
}

const targets = [];
if (has('reindex')) {
  const rows = [];
  for (const d of fs.readdirSync(root, { withFileTypes: true })) {
    if (!d.isDirectory()) continue;
    const f = path.join(root, d.name, 'VENDOR.json');
    if (!fs.existsSync(f)) continue;
    const v = JSON.parse(fs.readFileSync(f, 'utf8'));
    rows.push({ repo: v.repo, ref: v.ref, sha: v.sha, license: v.license, files: v.files, bytes: v.bytes, date: (v.fetchedAt || '').slice(0, 10) });
  }
  rows.sort((a, b) => a.repo.localeCompare(b.repo));
  fs.writeFileSync(path.join(root, '_rows.json'), JSON.stringify(rows, null, 2));
  writeManifest(rows);
  console.log(`reindexed ${rows.length} repos`);
  process.exit(0);
}
if (has('list')) {
  const list = JSON.parse(fs.readFileSync(String(flag('list')), 'utf8'));
  targets.push(...list);
} else {
  const repo = argv.find((a) => !a.startsWith('--') && a.includes('/'));
  if (!repo) { console.error('usage: node tools/vendor.mjs --list vendor/targets.json'); process.exit(1); }
  targets.push({ repo, ref: flag('ref', 'main') });
}

fs.mkdirSync(root, { recursive: true });
const rowsPath = path.join(root, '_rows.json');
const rows = fs.existsSync(rowsPath) ? JSON.parse(fs.readFileSync(rowsPath, 'utf8')) : [];
const checksumPath = path.join(root, '_checksums.jsonl');

for (const t of targets) {
  const repo = t.repo;
  const ref = t.ref || 'main';
  const slug = repo.replace('/', '__');
  const dest = path.join(root, slug);
  if (fs.existsSync(dest) && !has('force')) { console.log(`skip ${repo} (exists)`); continue; }
  process.stdout.write(`fetch ${repo}@${ref} ... `);
  const sha = await resolveSha(repo, ref);
  const zip = await downloadZip(repo, sha);
  const files = unzip(zip);
  fs.mkdirSync(dest, { recursive: true });
  let bytes = 0, written = 0;
  for (const f of files) {
    const rel = f.name.replace(/^[^/]+\//, ''); // strip top-level folder
    if (!rel || rel.startsWith('.git/')) continue;
    if (t.paths && !t.paths.some((p) => rel === p || rel.startsWith(p.replace(/\/?$/, '/')))) continue;
    if (BIN.test(rel) && !keepBinaries && f.data.length > maxBytes) continue;
    const out = path.join(dest, rel);
    if (!out.startsWith(dest)) continue; // zip-slip guard
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, f.data);
    bytes += f.data.length; written++;
    fs.appendFileSync(checksumPath, JSON.stringify({ repo, sha, file: rel, bytes: f.data.length, sha256: crypto.createHash('sha256').update(f.data).digest('hex') }) + '\n');
  }
  // license detection
  const licFile = files.map((f) => f.name.replace(/^[^/]+\//, '')).find((n) => /^(LICEN[CS]E|COPYING)(\.(md|txt))?$/i.test(n));
  let license = t.license || 'NOASSERTION';
  try {
    const meta = await api(`https://api.github.com/repos/${repo}`);
    if (meta.license?.spdx_id) license = meta.license.spdx_id;
  } catch {}
  fs.writeFileSync(path.join(dest, 'VENDOR.json'), JSON.stringify({ repo, ref, sha, license, licenseFile: licFile || null, files: written, bytes, fetchedAt: new Date().toISOString() }, null, 2));
  rows.push({ repo, ref, sha, license, files: written, bytes, date: new Date().toISOString().slice(0, 10) });
  console.log(`ok ${written} files ${(bytes / 1024).toFixed(0)}KB license=${license}`);
}
fs.writeFileSync(rowsPath, JSON.stringify(rows, null, 2));
writeManifest(rows);
console.log(`manifest -> ${path.join(root, 'MANIFEST.md')}`);
