#!/usr/bin/env node
/**
 * verify-atoms.mjs — 原子的证据核对。
 *
 * 笔记有 verify-quotes.mjs 守；但原子是「转述 + 页码」，漂移风险更高：
 * 上一份上游研究里就抓到一处行号错引（signs.md:103 根本不存在）。
 * 所以原子的《证据与边界》里那段英文引文，必须真的出现在它声称的那一页。
 *
 * 判定：
 *   ✓ verified       引文在该页（±1 页容差，与 verify-quotes 一致）
 *   ~ no-quote        证据段没有英文引文（纯转述），无法机器核对 → 计入待人工复核
 *   ✗ mismatch        引文不在该页
 *   ? unknown-ref     ref 不在已知书目里
 *
 * 用法：
 *   node tools/verify-atoms.mjs             # 全部原子
 *   node tools/verify-atoms.mjs --json
 *   node tools/verify-atoms.mjs --strict    # mismatch > 0 即失败
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ATLAS = path.join(ROOT, 'atlas');
const ARGS = new Set(process.argv.slice(2));
const JSON_OUT = ARGS.has('--json');
const STRICT = ARGS.has('--strict');
// ±N 页容差：引文可能跨页，所以默认允许差 1 页。代价是「loc 写错一页」也会被放过；
// 想确认 loc 没有差一页，用 --tolerance=0。（本工具还会把引号/破折号折平、忽略大小写，
// 所以「标点与原文不一致」它也查不出来——那是 check-verbatim.mjs 的活。）
const TOL = (() => {
  const a = process.argv.find((x) => x.startsWith('--tolerance='));
  if (!a) return 1;
  const n = Number(a.split('=')[1]);
  return Number.isFinite(n) && n >= 0 ? n : 1;
})();

// 语料不随仓库分发（sources/ 与 extracts/ 都在 .gitignore 里）。公开克隆里没有 extracts/，
// 这条核对无从做起——此时应当明说「跳过」，而不是把所有原子判成 unknown-ref 然后飘红。
// 维护者本机有语料，走的仍是完整核对；ATLAS_NO_CORPUS=1 供 CI 显式模拟「无料」环境。
const CORPUS = path.join(ROOT, 'extracts');
if (process.env.ATLAS_NO_CORPUS === '1' || !fs.existsSync(CORPUS)) {
  console.log('~ 跳过：本机没有 extracts/（语料不随仓库分发），引文核对无从做起');
  console.log('~ 要跑完整核对，把书放进 sources/books/ 并按 docs/sources-map.md 抽取');
  process.exit(0);
}

// 书：凡 extracts/<slug>/text/pages.jsonl 存在，就自动登记为可核对来源。
// （早先这里是手写白名单，每进一本新书就卡住一次——注册表应该跟数据走。）
const BOOKS = Object.fromEntries(
  fs.readdirSync(path.join(ROOT, 'extracts'), { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(ROOT, 'extracts', e.name, 'text', 'pages.jsonl')))
    .map((e) => [e.name, e.name]),
);

// 纯扫描来源（text/pages.jsonl 是 OCR 产物）不能逐字核对：Windows OCR 会把
// graphics 读成 graphlcs、calculations 读成 calculatlons、Minard's 读成 Minard，s，
// 逐字比对会把这些（目验过的）引文全判成 mismatch。对这类来源改用**词级**核对：
// 引文的每个词都要在同页出现，长度 ≥5 的词允许 1 个字符的 OCR 混淆。
// 通过记为 `≈ ocr-words`，不等于 verified——OCR 只当索引，引文仍须人眼看页图。
const OCR_REFS = new Set();
for (const ref of Object.keys(BOOKS)) {
  const q = path.join(ROOT, 'extracts', ref, 'quality.json');
  const m = path.join(ROOT, 'extracts', ref, 'meta.json');
  let isOcr = false;
  try { if (fs.existsSync(q)) isOcr = JSON.parse(fs.readFileSync(q, 'utf8')).basis === 'ocr'; } catch {}
  try {
    if (!isOcr && fs.existsSync(m)) isOcr = JSON.parse(fs.readFileSync(m, 'utf8')).textLayer === false;
  } catch {}
  if (isOcr) OCR_REFS.add(ref);
}

// 官方规范没有页码：按「本地快照目录 + 条款名」核对——
// 引文必须真的出现在该来源的本地文件里，loc 只负责人能找回条款。
const GUIDELINES = {
  'apple-hig': 'sources/platform-guidelines/Apple-HIG/docs',
  'govuk-design-system': 'vendor/alphagov__govuk-design-system/src',
  'govuk-design-system-views': 'vendor/alphagov__govuk-design-system/views',
  'wai-aria-apg': 'vendor/w3c__aria-practices/content',
  'wcag': 'vendor/w3c__wcag',
  'fluent2': 'vendor/microsoft__fluent2.microsoft.design',
  'uswds': 'vendor/uswds__designsystem.digital.gov',
  'material3': 'vendor/material-components__material-web',
  // GDS 的 vale 规则集是设计指南的**规则化副本**，引文要从这里取：
  // extracts/gds-style-guide 只是 govuk.md 的 17 页快照，不含缩写/大写/冗长词表。
  'gds-vale-styles': 'vendor/alphagov__gds-vale-styles',
  // 去 AI 味的轮子：只支撑 constraint，不支撑 suggestion
  'humanizer': 'vendor/blader__humanizer',
  'stop-slop': 'vendor/hardikpandya__stop-slop',
  'unslop': 'vendor/heydamir__unslop',
  // 中文去 AI 味：三个中文版与它们的英文上游分开登记，好在 evidence 里分清
  // 「哪条是中文重写的判据」与「哪条只是翻译」。
  'humanizer-zh': 'vendor/op7418__Humanizer-zh',
  'humanizer-zh-tr': 'vendor/Show-Chan97__Humanizer-zh',
  'de-ai-prompt': 'vendor/lingfengQAQ__De-AI-Prompt-Enhancer-Writer-Booster-SKILL',
  'wp-ai-writing': 'vendor/wikipedia__signs-of-ai-writing',
  'web-interface-guidelines': 'vendor/vercel-labs__web-interface-guidelines',
  // 框架/工具链的官方文档：版本化严重，每条原子必须带 framework@version 与快照日期。
  // 快照只存文字（sources/ 不发布），引文按「文件 + 章节标题」核对。
  'react-19-docs': 'sources/framework-docs/react-19-docs',
  'vite-docs': 'sources/framework-docs/vite-docs',
  'vue-3-docs': 'sources/framework-docs/vue-3-docs',
  'next-js-docs': 'sources/framework-docs/next-js-docs',
  'vitest-docs': 'sources/framework-docs/vitest-docs',
  'playwright-docs': 'sources/framework-docs/playwright-docs',
  'pnpm-docs': 'sources/framework-docs/pnpm-docs',
  'axe-core-docs': 'sources/framework-docs/axe-core-docs',
  'axe-playwright-docs': 'sources/framework-docs/axe-playwright-docs',
  'lighthouse-ci-docs': 'sources/framework-docs/lighthouse-ci-docs',
  'tailwind-docs': 'sources/framework-docs/tailwind-docs',
  'eslint-docs': 'sources/framework-docs/eslint-docs',
  'typescript-docs': 'sources/framework-docs/typescript-docs',
};

// 抽取自 HTML 的来源（Icon Handbook、clreq）会留下 &rsquo; &mdash; 这类实体；
// 不先还原它们，正确的引文会被判成 mismatch——这是抽取产物，不是内容差异。
const decodeEntities = (s) => s.replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, (m, e) => {
  if (e[0] === '#') {
    const n = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
    return Number.isFinite(n) ? String.fromCodePoint(n) : m;
  }
  const map = { rsquo: "'", lsquo: "'", rdquo: '"', ldquo: '"', mdash: '-', ndash: '-', hellip: '…', nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
  return map[e.toLowerCase()] ?? m;
});

const norm = (s) => decodeEntities(String(s || ''))
  .replace(/[\u2018\u2019\u201a\u201b]/g, "'")
  .replace(/[\u201c\u201d]/g, '"')
  // U+2010 HYPHEN 也归到 '-'：不少出版社（本库里的 information-architecture 就是）
  // 用 U+2010 做行末断词，`organiza‐\ntion` 归一后应等于引文里的 `organization`。
  // 少了这一条，引文本身没错、页码也没错，却会被判成 mismatch。
  .replace(/[\u2010-\u2015\u2212]/g, '-')
  .replace(/\s+/g, ' ')
  // 中文没有词间空格：PDF 文本层常把一句话在行尾折断，折出来的空格是抽取产物，
  // 不是内容差异。中文书里的引文因此按「非 ASCII 之间不计空白」比对；
  // 英文引文不受影响（ASCII 两侧的空格保留）。
  //
  // 扫描件走 Windows OCR，它还会在每个汉字、标点、数字之间插空格：非 ASCII 与
  // 数字/拉丁字母相邻处的那一格同样是抽取产物，一并消掉。注意这三条必须留在
  // 「引号与连接号已经折成 ASCII」之后——若提前做，页面里 `—` 与引文里 `-`
  // 会被整成两个不同的形状，英文引文会莫名其妙地对不上。
  .replace(/([^\x00-\x7f])\s+(?=[^\x00-\x7f])/g, '$1')
  .replace(/([^\x00-\x7f])\s+(?=[0-9A-Za-z])/g, '$1')
  .replace(/([0-9A-Za-z])\s+(?=[^\x00-\x7f])/g, '$1')
  .replace(/([a-z])-\s+([a-z])/g, '$1$2')
  .trim()
  .toLowerCase();

const pageCache = new Map();
function pagesOf(ref) {
  if (pageCache.has(ref)) return pageCache.get(ref);
  const f = path.join(ROOT, 'extracts', BOOKS[ref], 'text', 'pages.jsonl');
  const m = new Map();
  if (fs.existsSync(f)) {
    for (const l of fs.readFileSync(f, 'utf8').split('\n')) {
      if (!l.trim()) continue;
      try { const o = JSON.parse(l); m.set(o.page, o.text); } catch {}
    }
  }
  pageCache.set(ref, m);
  return m;
}

// 词级核对：OCR 把个别字母读错是常态，逐字不可能对上；整句语义仍能对上。
// 判据：引文里**够比例的**词都要在同页出现，短词允许 1 个字符的混淆（l↔1、i↔l），
// 长词允许 2 个（`requlres`、`distorrion`、`superlor` 这类）。覆盖率 ≥85% 才放行，
// 结果记为 `≈ ocr-words`。这不证明引文逐字正确，只证明「这页确实说了这些话」——
// 它的职责是拦住「引错页 / 编句子」，不是替人眼复核。
const wordsOf = (s) => s.split(/[^a-z0-9']+/).filter((w) => w.length > 1);
function editWithin(a, b, max) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > max) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      rowMin = Math.min(rowMin, cur[j]);
    }
    if (rowMin > max) return false;
    prev = cur;
  }
  return prev[b.length] <= max;
}
function fuzzyIn(flat, w, max) {
  for (const len of [w.length - 1, w.length, w.length + 1]) {
    if (len < 1) continue;
    for (let i = 0; i + len <= flat.length; i++) {
      if (editWithin(flat.slice(i, i + len), w, max)) return true;
    }
  }
  return false;
}
// 返回覆盖率（0–1），调用方按阈值判定。取所有偏移里最高的那一页。
function wordCoverage(pages, p, quote) {
  const qs = wordsOf(norm(quote));
  if (!qs.length) return 0;
  const offs = [0];
  for (let d = 1; d <= TOL; d++) offs.push(d, -d);
  let best = 0;
  for (const off of offs) {
    const t = norm(pages.get(p + off));
    if (!t) continue;
    // OCR 常在词中间插空格（`communi cated`、`statls tical`）：把页面压掉空格再找。
    const flat = t.replace(/ /g, '');
    const have = wordsOf(t);
    const haveSet = new Set(have);
    let hit = 0;
    for (const w of qs) {
      if (haveSet.has(w) || flat.includes(w)) { hit++; continue; }
      if (w.length < 5) continue;
      const max = w.length >= 8 ? 2 : 1;
      if (fuzzyIn(flat, w, max) || have.some((x) => editWithin(x, w, max))) hit++;
    }
    best = Math.max(best, hit / qs.length);
  }
  return best;
}

// 中文扫描件（GB/T 15834 这类国标）走不了上面那套：OCR 出来的汉字之间没有词，
// wordsOf 会一个词都切不出来，覆盖率恒为 0。改用**汉字二元组**核对：引文切成相邻两字
// 的片，逐片看该页有没有。OCR 错一个字会打掉两片，故二元组召回率 ≈ (1-字错误率)²。
// 阈值同为 0.85，等价于「该页汉字错误率约 ≤8%」——仍然只证明「这页确实写了这些字」，
// 不证明引文逐字正确；中文标点的形状（、／，、——／—）必须人眼看页图。
const cjkOf = (s) => (s.match(/[\u4e00-\u9fff]/g) || []).join('');
function bigramCoverage(pages, p, quote) {
  const q = cjkOf(norm(quote));
  if (q.length < 2) return 0;
  const grams = [];
  for (let i = 0; i + 1 < q.length; i++) grams.push(q.slice(i, i + 2));
  const offs = [0];
  for (let d = 1; d <= TOL; d++) offs.push(d, -d);
  let best = 0;
  for (const off of offs) {
    const raw = pages.get(p + off);
    if (!raw) continue;
    const flat = cjkOf(norm(raw));
    if (!flat) continue;
    let hit = 0;
    for (const g of grams) if (flat.includes(g)) hit++;
    best = Math.max(best, hit / grams.length);
  }
  return best;
}

const gCache = new Map();function guidelinesText(ref) {
  if (gCache.has(ref)) return gCache.get(ref);
  const dir = path.join(ROOT, GUIDELINES[ref]);
  let acc = '';
  if (fs.existsSync(dir)) {
    const walkDir = (d) => {
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const p = path.join(d, e.name);
        if (e.isDirectory()) walkDir(p);
        // 2026-12-01：框架文档大量用 .mdx（Next.js 就是），旧白名单只认 .md，
        // 结果「引文明明在文件里」却全判 mismatch——白名单要跟着上游格式走。
        else if (/\.(md|mdx|markdown|html|njk|txt|js|py)$/i.test(e.name)) acc += '\n' + fs.readFileSync(p, 'utf8');
      }
    };
    walkDir(dir);
  }
  const t = norm(acc);
  gCache.set(ref, t);
  return t;
}

// 无分页来源（EPUB）：按章核验。extracts/<slug>/text/chapters/NNN.md，首行是 `# 章标题`。
// loc 写成 `Ch.6 / Our Perception is Biased`，这里按「斜杠后的标题」找章文件；
// 找不到同名章时退化为全书逐章搜索（仍然要求引文完整出现，只是定位精度降一档）。
const chapterCache = new Map();
function chaptersOf(ref) {
  if (chapterCache.has(ref)) return chapterCache.get(ref);
  const dir = path.join(ROOT, 'extracts', BOOKS[ref], 'text', 'chapters');
  const list = [];
  if (fs.existsSync(dir)) {
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) {
      const body = fs.readFileSync(path.join(dir, f), 'utf8');
      const title = (body.split('\n').find((l) => l.startsWith('# ')) || '').replace(/^#\s*/, '').trim();
      list.push({ file: f, title, norm: norm(body), normTitle: norm(title) });
    }
  }
  chapterCache.set(ref, list);
  return list;
}

function chapterHit(ref, needle, tail) {
  const chs = chaptersOf(ref);
  if (!chs.length) return false;
  const wanted = norm((tail.split('/')[1] || '').replace(/§.*$/, ''));
  const pick = wanted ? chs.filter((c) => c.normTitle.includes(wanted) || wanted.includes(c.normTitle)) : [];
  const spaces = pick.length ? pick : chs;
  return spaces.some((c) => c.norm.includes(needle) || c.norm.replace(/-/g, '').includes(needle.replace(/-/g, '')));
}

function splitFrontmatter(text) {
  const m = text.replace(/^\uFEFF/, '').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? { yaml: m[1], body: m[2] } : null;
}

function section(body, name) {
  const parts = body.split(/^##\s+(.+)$/m);
  for (let i = 1; i < parts.length; i += 2) if (parts[i].trim() === name) return (parts[i + 1] || '').trim();
  return '';
}

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!e.name.startsWith('_')) walk(p, out); }
    else if (e.name.endsWith('.md') && !e.name.startsWith('_')) out.push(p);
  }
  return out;
}

const results = [];
for (const file of walk(ATLAS)) {
  const rel = path.relative(ROOT, file).split(path.sep).join('/');
  const split = splitFrontmatter(fs.readFileSync(file, 'utf8'));
  if (!split) { results.push({ file: rel, id: '?', status: 'mismatch', detail: '无 frontmatter' }); continue; }

  const id = (split.yaml.match(/^id:\s*(.+)$/m) || [])[1]?.trim() || '?';
  const yaml = split.yaml;
  // evidence 可能有多条，逐条取 ref + loc
  const blocks = yaml.split(/^\s*-\s+ref:/m).slice(1);
  const evs = blocks.map((b) => {
    const ref = b.split(/\r?\n/)[0].trim();
    const loc = (b.match(/loc:\s*"?([^"\n]+)"?/) || [])[1] || '';
    return { ref, loc };
  });

  const evidenceText = section(split.body, '证据与边界');
  // 每一行 `> "quote" —— p.NNN`（书）或 `—— 条款名`（规范/轮子）配对自己的核对方式。
  const pairs = [...evidenceText.matchAll(/^>\s*"([^"\n]{10,400})"\s*(?:——|—{1,2}|--|-{2})\s*(.+)$/gm)]
    .map((m) => ({ q: m[1], tail: m[2].trim(), p: Number((m[2].match(/p\.?\s*(\d+)/) || [])[1]) || null }));

  if (evs.length === 0) { results.push({ file: rel, id, status: 'no-quote', detail: '无 evidence' }); continue; }
  const known = evs.filter((e) => BOOKS[e.ref] || GUIDELINES[e.ref]);
  if (known.length === 0) { results.push({ file: rel, id, status: 'unknown-ref', detail: `ref=${evs.map((e) => e.ref).join(',')}` }); continue; }
  if (pairs.length === 0) { results.push({ file: rel, id, status: 'no-quote', detail: '证据段没有 `> "…" —— p.N / 条款` 行' }); continue; }

  let worst = 'verified';
  let detail = '';
  let ocrCov = 0;
  for (const { q, p, tail } of pairs) {
    const needle = norm(q);
    let ok = false;
    let ocrOk = false;
    for (const ev of known) {
      if (BOOKS[ev.ref]) {
        if (p === null) {
          // 没有 p.NNN：可能是 EPUB 的按章定位（`Ch.6 / 章节标题`）。
          if (/Ch\.\s?\d+/i.test(tail) && chapterHit(ev.ref, needle, tail)) { ok = true; break; }
          continue;
        }
        const pages = pagesOf(ev.ref);
        const offs = [0];
        for (let d = 1; d <= TOL; d++) offs.push(d, -d);
        for (const off of offs) {
          const pg = p + off;
          const t = norm(pages.get(pg));
          // 兜底：只差连接号。出版社会在行末把复合词断开（`narrow-and-\ndeep`），
          // 归一后与引文里的 `narrow-and-deep` 差一个 `-`；同理 `organiza‐\ntion`
          // 与 `organization` 也可能一方带连接号一方不带。整串去连接号再比一次。
          if (t && (t.includes(needle) || t.replace(/-/g, '').includes(needle.replace(/-/g, '')))) { ok = true; break; }
        }
        if (!ok && OCR_REFS.has(ev.ref)) {
          const cov = Math.max(wordCoverage(pages, p, q), bigramCoverage(pages, p, q));
          if (cov >= 0.85) { ocrOk = true; ocrCov = Math.max(ocrCov, cov); }
        }
      } else if (guidelinesText(ev.ref).includes(needle)) {
        ok = true;
      }
      if (ok) break;
    }
    if (ok) continue;
    if (ocrOk) { if (worst === 'verified') worst = 'ocr-words'; continue; }
    worst = 'mismatch';
    detail = `${tail}: "${q.slice(0, 60)}…"`;
  }
  results.push({ file: rel, id, status: worst, detail: worst === 'ocr-words' ? `词覆盖 ${Math.round(ocrCov * 100)}%` : detail });
}

const by = (s) => results.filter((r) => r.status === s);
const bad = by('mismatch');
const unknown = by('unknown-ref');
const noq = by('no-quote');
const ocr = by('ocr-words');

if (JSON_OUT) {
  console.log(JSON.stringify({ total: results.length, verified: by('verified').length, ocr_words: ocr, mismatch: bad, unknown_ref: unknown, no_quote: noq }, null, 2));
} else {
  const ok = by('verified').length;
  console.log(`原子证据核对: ${results.length} 条\n`);
  console.log(`  ✓ verified    ${ok}`);
  console.log(`  ≈ ocr-words   ${ocr.length}   （扫描来源：词/汉字二元组覆盖率达标，引文仍须人眼看页图）`);
  console.log(`  ~ no-quote    ${noq.length}   （纯转述，需人工复核）`);
  console.log(`  ? unknown-ref ${unknown.length}`);
  console.log(`  ✗ mismatch    ${bad.length}`);
  for (const r of [...bad, ...unknown]) console.log(`\n  ${r.status === 'mismatch' ? '✗' : '?'} ${r.file} [${r.id}]\n      ${r.detail}`);
  if (ocr.length) {
    console.log('\n  扫描来源（词级核对通过，不等于逐字核对）：');
    for (const r of ocr) console.log(`    ≈ ${r.id}`);
  }
  if (noq.length) {
    console.log('\n  未机器核对的条目：');
    for (const r of noq) console.log(`    ~ ${r.id}  ${r.detail}`);
  }
}

process.exit(bad.length || unknown.length || (STRICT && noq.length) ? 1 : 0);
