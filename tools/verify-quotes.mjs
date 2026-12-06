#!/usr/bin/env node
// verify-quotes.mjs — check that every note's quote really occurs on its cited page.
// Usage: node tools/verify-quotes.mjs <extracts/slug/notes/*.jsonl ...>
// Exit 1 when match rate < 90%.

import fs from 'node:fs';
import path from 'node:path';

const files = process.argv.slice(2);
if (!files.length) { console.error('usage: node tools/verify-quotes.mjs <notes/*.jsonl>'); process.exit(1); }
const norm = (s) => String(s || '').replace(/[\u2018\u2019\u201c\u201d]/g, "'").replace(/[\u2013\u2014]/g, '-').replace(/\s+/g, ' ').replace(/([a-z])-\s+([a-z])/g, '$1$2').trim().toLowerCase();

let total = 0, matched = 0;
const failures = [];
for (const file of files) {
  const slugDir = path.dirname(path.dirname(file)); // extracts/<slug>
  const pagesFile = path.join(slugDir, 'text', 'pages.jsonl');
  if (!fs.existsSync(pagesFile)) { console.error(`missing ${pagesFile}`); continue; }
  const pages = new Map();
  for (const line of fs.readFileSync(pagesFile, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    try { const o = JSON.parse(line); pages.set(o.page, o.text); } catch {}
  }
  const lines = fs.readFileSync(file, 'utf8').split('\n').filter((l) => l.trim());
  let fTotal = 0, fMatch = 0;
  for (const line of lines) {
    let e; try { e = JSON.parse(line); } catch { continue; }
    if (!e.quote) continue;
    fTotal++; total++;
    const q = norm(e.quote);
    let ok = false;
    for (const p of [e.page, e.page - 1, e.page + 1]) {
      const t = norm(pages.get(p));
      if (t && t.includes(q)) { ok = true; break; }
    }
    if (ok) { fMatch++; matched++; } else failures.push(`${path.basename(file)}:${e.id} p${e.page} :: ${e.quote.slice(0, 60)}`);
  }
  console.log(`${path.basename(file)}  ${fMatch}/${fTotal}  ${fTotal ? ((fMatch / fTotal) * 100).toFixed(1) : 100}%`);
}
const rate = total ? (matched / total) * 100 : 100;
console.log(`\nTOTAL ${matched}/${total} = ${rate.toFixed(1)}%`);
if (failures.length) { console.log('\nFAILURES'); for (const f of failures.slice(0, 20)) console.log('  ' + f); }
if (rate < 90) { console.error('\nFAIL: quote match rate below 90%'); process.exit(1); }
