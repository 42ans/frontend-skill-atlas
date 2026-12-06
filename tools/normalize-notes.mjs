#!/usr/bin/env node
// normalize-notes.mjs — enforce one ID namespace per book and validate note schema.
// Idempotent. Usage: node tools/normalize-notes.mjs [--check]
import fs from 'node:fs';
import path from 'node:path';

const check = process.argv.includes('--check');
const PREFIX = {
  'refactoring-ui': 'RU',
  'inclusive-design-patterns': 'IDP',
  'about-face-4': 'AF4',
  'designing-interfaces': 'DI',
};
const DOMAINS = new Set(['typography', 'color', 'layout', 'space', 'motion', 'a11y', 'copy', 'component', 'system']);
const ids = new Map();
let files = 0, rows = 0, changed = 0;
const problems = [];

for (const slug of Object.keys(PREFIX)) {
  const dir = path.join('extracts', slug, 'notes');
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.jsonl'))) {
    files++;
    const full = path.join(dir, f);
    const out = [];
    for (const [i, line] of fs.readFileSync(full, 'utf8').split('\n').entries()) {
      if (!line.trim()) continue;
      let o;
      try { o = JSON.parse(line); } catch { problems.push(`${full}:${i + 1} invalid JSON`); continue; }
      rows++;
      const want = PREFIX[slug] + '-';
      if (o.id && !o.id.startsWith(want)) {
        o.id = o.id.replace(/^[A-Z0-9]+-/, want);
        changed++;
      }
      if (!o.id || !o.title || !o.claim || !o.page || !o.stance || !o.domain) problems.push(`${o.id} missing field`);
      if (!['suggestion', 'constraint'].includes(o.stance)) problems.push(`${o.id} stance=${o.stance}`);
      if (!DOMAINS.has(o.domain)) problems.push(`${o.id} domain=${o.domain}`);
      if (o.quote) {
        const w = o.quote.split(/\s+/).filter(Boolean).length;
        if (w < 6 || w > 25) problems.push(`${o.id} quote words=${w}`);
      }
      if (ids.has(o.id)) problems.push(`${o.id} duplicate (${ids.get(o.id)} vs ${full})`);
      ids.set(o.id, full);
      out.push(JSON.stringify(o));
    }
    if (!check) fs.writeFileSync(full, out.join('\n') + '\n', 'utf8');
  }
}
console.log(`${check ? 'checked' : 'normalized'} files=${files} entries=${rows} ids_changed=${changed} unique_ids=${ids.size} problems=${problems.length}`);
for (const p of problems.slice(0, 15)) console.log('  ' + p);
process.exit(problems.length ? 1 : 0);
