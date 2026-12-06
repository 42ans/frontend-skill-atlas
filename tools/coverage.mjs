#!/usr/bin/env node
/**
 * coverage.mjs — 原始资料 → 笔记 → 原子的覆盖矩阵。
 *
 * 回答三个问题：
 *   1. 哪些资料已经抽取、哪些已经读过（有笔记）；
 *   2. 每本资料产出了多少原子；
 *   3. 每个设计域的原子分布，哪里还是空的。
 *
 * 用法：node tools/coverage.mjs [--json]
 */
import fs from 'node:fs';
import path from 'node:path';

const JSON_OUT = process.argv.includes('--json');

// 原子 ID 前缀 → 来源
const PREFIX_SOURCE = {
  RU: 'refactoring-ui',
  IDP: 'inclusive-design-patterns',
  FORM: 'about-face-4 + designing-interfaces',
  UNDO: 'about-face-4 + designing-interfaces',
  DS: 'humanizer / stop-slop / unslop',
  HIG: 'apple-hig',
  GOVUK: 'govuk-design-system',
  VOICE: 'conversational-design / strategic-writing-for-ux / writing-is-designing / content-design',
  ATOM: 'atomic-design',
  TYPO: 'on-web-typography',
  MOTION: 'designing-interface-animation',
  SOC1: 'designing-social-interfaces (pt1)',
  SOC2: 'designing-social-interfaces (pt2)',
  ICON: 'the-icon-handbook',
  DATA: 'storytelling-with-data',
  A11Y: 'accessibility-for-everyone',
  GDS: 'gds-style-guide',
  CLREQ: 'clreq',
};

const walk = (dir, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
};

// ---- 每本资料：页 / 笔记 ----
const sources = [];
for (const slug of fs.readdirSync('extracts')) {
  const dir = path.join('extracts', slug);
  const pagesF = path.join(dir, 'text', 'pages.jsonl');
  if (!fs.existsSync(pagesF)) continue;
  const pages = fs.readFileSync(pagesF, 'utf8').split('\n').filter(Boolean).length;

  let notes = 0;
  const covered = new Set();
  const nd = path.join(dir, 'notes');
  if (fs.existsSync(nd)) {
    for (const f of fs.readdirSync(nd).filter((x) => x.endsWith('.jsonl'))) {
      for (const l of fs.readFileSync(path.join(nd, f), 'utf8').split('\n').filter(Boolean)) {
        try { const o = JSON.parse(l); notes++; if (o.page) covered.add(o.page); } catch {}
      }
    }
  }
  sources.push({ slug, pages, notes, covered: covered.size });
}

// ---- 原子：按前缀与域 ----
const byPrefix = {};
const byRef = {}; // 原子按 evidence.ref 归到书名
const byDomain = {};
let atomCount = 0;
for (const f of walk('atlas').filter((p) => p.endsWith('.md')
  && !p.includes('_inbox')
  && !path.basename(p).startsWith('_'))) {
  const t = fs.readFileSync(f, 'utf8');
  const id = (t.match(/^id:\s*(.+)$/m) || [])[1] || '';
  const dom = (t.match(/^domain:\s*(.+)$/m) || [])[1] || '?';
  const pre = id.split('-')[0];
  byPrefix[pre] = (byPrefix[pre] || 0) + 1;
  atomCount++;
  // 归因以 evidence.ref 为准：ID 前缀会猜错（SOC-24 用的是 SOC 前缀，SOC1/SOC2 是笔记分段）
  const refs = new Set([...t.matchAll(/^\s+-\s*ref:\s*(.+)$/gm)].map((m) => m[1].trim().replace(/^["']|["']$/g, '')));
  for (const r of refs) byRef[r] = (byRef[r] || 0) + 1;
  byDomain[dom] = (byDomain[dom] || 0) + 1;
}

// ---- 输出 ----
const rows = sources.map((s) => ({
  ...s,
  atoms: byRef[s.slug] || 0, // 引用该书的原子数（一条原子可引用多本书）
}));

const total = {
  pages: rows.reduce((a, r) => a + r.pages, 0),
  notes: rows.reduce((a, r) => a + r.notes, 0),
  atoms: atomCount,
  read: rows.filter((r) => r.notes > 0).length,
};

if (JSON_OUT) {
  console.log(JSON.stringify({ sources: rows, byDomain, byPrefix, total }, null, 2));
} else {
  const w = Math.max(...rows.map((r) => r.slug.length));
  console.log(`资料${' '.repeat(w - 2)}  页   笔记   原子   覆盖页`);
  for (const r of rows.sort((a, b) => b.pages - a.pages)) {
    console.log(`${r.slug.padEnd(w)}  ${String(r.pages).padStart(4)}  ${String(r.notes).padStart(5)}  ${String(r.atoms).padStart(5)}  ${String(r.covered).padStart(5)}`);
  }
  console.log(`\n合计：${total.read}/${rows.length} 本已读，${total.pages} 页，${total.notes} 条笔记，${total.atoms} 条原子`);
  console.log('（原子列 = 引用该书的原子数；一条原子可引用多本书，故列和大于总原子数）');
  console.log('\n按域：');
  for (const [d, n] of Object.entries(byDomain).sort((a, b) => b[1] - a[1])) {
    console.log(`  ${d.padEnd(12)} ${String(n).padStart(3)} ${n === 0 ? '  ← 空' : ''}`);
  }
  for (const d of ['motion', 'system', 'depth', 'space', 'typography', 'color']) {
    if (!(d in byDomain)) console.log(`  ${d.padEnd(12)}   0   ← 空`);
  }
}
