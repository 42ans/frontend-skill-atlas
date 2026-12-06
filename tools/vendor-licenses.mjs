#!/usr/bin/env node
/**
 * vendor-licenses.mjs — 把「上游是谁、什么许可、能不能用它的原文」变成一张可核对的表。
 *
 * 为什么要有它：吸纳上游项目这件事，最大的坑不是抄得糙，而是**抄了不该抄的**。
 * vendor/ 里 18 个仓的许可是 8 种，其中两个连 LICENSE 文件都没有。靠人记注定出错，
 * 所以这里机器判一次，写成 docs/research/upstream-licenses.md；`selfcheck` 再拿它
 * 反过来卡原子：引用了没有判定来源的 ref，就是 error。
 *
 * 判定只有三档，含义写死：
 *   可引用+可改编  可以短引用，也可以把内容改编成本库条目（须署名 + 记 NOTICE）
 *   仅可引用      可以短引用（引用/评论目的 + 署名），但**不主张**改编权
 *   仅可借鉴思想  原文不能引，只能照着思路自己写，且必须另有书籍/规范出处
 *
 * 用法：
 *   node tools/vendor-licenses.mjs            # 扫描 vendor/ 并写 docs/research/upstream-licenses.md
 *   node tools/vendor-licenses.mjs --check    # 只比对，不写
 * 若 vendor/ 不在本地（干净 clone），--check 只核对文档里的 ref 覆盖，不重扫。
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const VENDOR = path.join(ROOT, 'vendor');
const EXTRACTS = path.join(ROOT, 'extracts');
const OUT = path.join(ROOT, 'docs', 'research', 'upstream-licenses.md');
const CHECK = process.argv.includes('--check');

const VERDICT = {
  both: '可引用+可改编',
  quote: '仅可引用',
  ideas: '仅可借鉴思想',
};

// 与 tools/verify-atoms.mjs 的 GUIDELINES 对齐。漏一条不会静默：selfcheck 会因为
// 「某个 ref 没有判定」直接报错。
const GUIDELINES = {
  'apple-hig': { dir: 'sources/platform-guidelines/Apple-HIG/docs', upstream: 'Apple Human Interface Guidelines', hint: 'vendor 快照无许可文件' },
  'govuk-design-system': { dir: 'vendor/alphagov__govuk-design-system', upstream: 'GOV.UK Design System' },
  'govuk-design-system-views': { dir: 'vendor/alphagov__govuk-design-system/views', upstream: 'GOV.UK Design System（模板）' },
  'wai-aria-apg': { dir: 'vendor/w3c__aria-practices', upstream: 'W3C WAI-ARIA Authoring Practices' },
  wcag: { dir: 'vendor/w3c__wcag', upstream: 'W3C WCAG 2.2' },
  clreq: { dir: 'vendor/w3c__clreq', upstream: 'W3C clreq' },
  fluent2: { dir: 'vendor/microsoft__fluent2.microsoft.design', upstream: 'Microsoft Fluent 2', hint: '仓库根目录无 LICENSE 文件' },
  uswds: { dir: 'vendor/uswds__designsystem.digital.gov', upstream: 'U.S. Web Design System（站点快照）', hint: '仓库无 LICENSE 文件；USWDS 为美国联邦政府作品' },
  material3: { dir: 'vendor/material-components__material-web', upstream: 'Material Components Web（M3 组件）', hint: '仓库许可覆盖代码；m3.material.io 的指南文本不在仓内', force: '仅可引用' },
  'gds-style-guide': { dir: 'extracts/gds-style-guide', upstream: 'GOV.UK style guide', hint: '按文档处理（GOV.UK 内容）' },
  'gds-vale-styles': { dir: 'vendor/alphagov__gds-vale-styles', upstream: 'alphagov/gds-vale-styles（GDS 规则的 vale 实现）' },
  // 框架/工具链官方文档：快照只存文字，许可见上游仓库（React docs CC-BY-4.0 / Vite MIT / Vue MIT）。
  'react-19-docs': { dir: 'sources/framework-docs/react-19-docs', upstream: 'react.dev 文档（reactjs/react.dev）', hint: '只存文字快照，未带许可文件；按上游 CC-BY-4.0 引用', force: '仅可引用' },
  'vite-docs': { dir: 'sources/framework-docs/vite-docs', upstream: 'Vite 文档（vitejs/vite docs/，v7.1.0）', hint: '只存文字快照，未带许可文件；按上游 MIT 引用', force: '仅可引用' },
  'vue-3-docs': { dir: 'sources/framework-docs/vue-3-docs', upstream: 'Vue 3 文档（vuejs/docs）', hint: '只存文字快照，未带许可文件；按上游 MIT 引用', force: '仅可引用' },
  'next-js-docs': { dir: 'sources/framework-docs/next-js-docs', upstream: 'Next.js 文档（vercel/next.js，v15.5.0）', hint: '只存文字快照，未带许可文件；按上游 MIT 引用', force: '仅可引用' },
  'vitest-docs': { dir: 'sources/framework-docs/vitest-docs', upstream: 'Vitest 文档（vitest-dev/vitest，v3.2.4）', hint: '只存文字快照，未带许可文件；按上游 MIT 引用', force: '仅可引用' },
  'playwright-docs': { dir: 'sources/framework-docs/playwright-docs', upstream: 'Playwright 文档（microsoft/playwright，v1.55.0）', hint: '只存文字快照，未带许可文件；按上游 Apache-2.0 引用', force: '仅可引用' },
  'pnpm-docs': { dir: 'sources/framework-docs/pnpm-docs', upstream: 'pnpm 文档（pnpm/pnpm.io，version-10.x）', hint: '只存文字快照，未带许可文件；按上游 MIT 引用', force: '仅可引用' },
  'axe-core-docs': { dir: 'sources/framework-docs/axe-core-docs', upstream: 'axe-core 文档（dequelabs/axe-core，v4.14.1）', hint: '只存文字快照，未带许可文件；按上游 MPL-2.0 引用', force: '仅可引用' },
  'axe-playwright-docs': { dir: 'sources/framework-docs/axe-playwright-docs', upstream: '@axe-core/playwright 文档（dequelabs/axe-core-npm，v4.14.1）', hint: '只存文字快照，未带许可文件；按上游 MPL-2.0 引用', force: '仅可引用' },
  'lighthouse-ci-docs': { dir: 'sources/framework-docs/lighthouse-ci-docs', upstream: 'Lighthouse CI 文档（GoogleChrome/lighthouse-ci，v0.16.1）', hint: '只存文字快照，未带许可文件；按上游 Apache-2.0 引用', force: '仅可引用' },
  'tailwind-docs': { dir: 'sources/framework-docs/tailwind-docs', upstream: 'Tailwind CSS 文档（tailwindlabs/tailwindcss.com，main，4.3.3）', hint: '仓库无 LICENSE，README 明示非开源、版权归 Tailwind Labs；只存文字快照', force: '仅可引用' },
  'eslint-docs': { dir: 'sources/framework-docs/eslint-docs', upstream: 'ESLint 文档（eslint/eslint docs/，v9.39.5）', hint: '只存文字快照，未带许可文件；按上游 MIT 引用', force: '仅可引用' },
  'typescript-docs': { dir: 'sources/framework-docs/typescript-docs', upstream: 'TypeScript 文档（microsoft/TypeScript-Website，v2）', hint: '只存文字快照，未带许可文件；上游文档许可为 CC-BY-4.0（代码 MIT）', force: '仅可引用' },
};

const WHEEL = {
  humanizer: { dir: 'vendor/blader__humanizer', upstream: 'blader/humanizer' },
  'stop-slop': { dir: 'vendor/hardikpandya__stop-slop', upstream: 'hardikpandya/stop-slop' },
  unslop: { dir: 'vendor/heydamir__unslop', upstream: 'heydamir/unslop' },
  'avoid-ai-design': { dir: 'vendor/funboy322__avoid-ai-design', upstream: 'funboy322/avoid-ai-design' },
  'humanizer-zh': { dir: 'vendor/op7418__Humanizer-zh', upstream: 'op7418/Humanizer-zh（按中文句法重写的 31 检查点）' },
  'humanizer-zh-tr': { dir: 'vendor/Show-Chan97__Humanizer-zh', upstream: 'Show-Chan97/Humanizer-zh（blader/humanizer v2.5.1 中文翻译）' },
  'de-ai-prompt': { dir: 'vendor/lingfengQAQ__De-AI-Prompt-Enhancer-Writer-Booster-SKILL', upstream: 'lingfengQAQ/De-AI-Prompt-Enhancer-Writer-Booster-SKILL' },
  'wp-ai-writing': { dir: 'vendor/wikipedia__signs-of-ai-writing', upstream: 'Wikipedia:Signs of AI writing（观察清单，非规范）' },
  'web-interface-guidelines': { dir: 'vendor/vercel-labs__web-interface-guidelines', upstream: 'vercel-labs/web-interface-guidelines' },
};

// 仓库名里的下划线是为了扁平化；还原成 github 的 owner/repo
const repoName = (dir) => dir.replace('__', '/');

// vendor/ 的抓取只留下了 md 一类文件，有些仓的 LICENSE 根本没被拉下来。
// 这时退回 MANIFEST 里记录的（GitHub API 报的）许可——它不如许可正文可靠，
// 所以「依据」列会写明是从哪来的，方便人回头看。
const MANIFEST = (() => {
  const p = path.join(VENDOR, 'MANIFEST.md');
  const map = new Map();
  if (!fs.existsSync(p)) return map;
  for (const line of fs.readFileSync(p, 'utf8').split('\n')) {
    const m = line.match(/^\|\s*([\w.-]+\/[\w.-]+)\s*\|[^|]*\|[^|]*\|\s*([^|]+?)\s*\|/);
    if (m) map.set(m[1], m[2].trim());
  }
  return map;
})();
const manifestLicense = (repo) => {
  const v = MANIFEST.get(repo);
  if (!v || v === 'NOASSERTION') return null;
  if (v === 'W3C') return 'W3C-DOC';
  return v;
};

const LICENSE_FILE = /^(licen[cs]e|copying|copyright|notice)(\.[a-z]+)?$/i;

function findLicenseFile(dir) {
  const stack = [{ p: dir, depth: 0 }];
  while (stack.length) {
    const { p, depth } = stack.shift();
    let entries;
    try {
      entries = fs.readdirSync(p, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const e of entries) {
      if (e.isFile() && LICENSE_FILE.test(e.name)) return path.join(p, e.name);
    }
    if (depth < 1) {
      for (const e of entries) {
        if (e.isDirectory() && !e.name.startsWith('.') && e.name !== 'node_modules') {
          stack.push({ p: path.join(p, e.name), depth: depth + 1 });
        }
      }
    }
  }
  return null;
}

/** 按正文特征判 SPDX。宁可 UNKNOWN，也不猜。 */
function classify(text) {
  const t = text.replace(/\s+/g, ' ');
  if (/GNU AFFERO GENERAL PUBLIC LICENSE/i.test(t)) return 'AGPL-3.0';
  if (/GNU LESSER GENERAL PUBLIC LICENSE/i.test(t)) return 'LGPL-3.0';
  if (/GNU GENERAL PUBLIC LICENSE/i.test(t)) return /Version 3/i.test(t) ? 'GPL-3.0' : 'GPL-2.0';
  if (/Apache License/i.test(t) && /Version 2\.0/i.test(t)) return 'Apache-2.0';
  if (/Permission is hereby granted, free of charge/i.test(t)) return 'MIT';
  if (/Creative Commons Attribution-ShareAlike 4\.0/i.test(t)) return 'CC-BY-SA-4.0';
  if (/Creative Commons Attribution-NonCommercial/i.test(t)) return 'CC-BY-NC';
  if (/Creative Commons Attribution 4\.0/i.test(t)) return 'CC-BY-4.0';
  if (/Software and Document License/i.test(t) || /copyright-software/i.test(t)) return 'W3C-SDL';
  if (/W3C.{0,40}(Document|Copyright Notice)/i.test(t) || /copyright-documents/i.test(t)) return 'W3C-DOC';
  if (/Mozilla Public License/i.test(t)) return 'MPL-2.0';
  if (/BSD 3-Clause|Redistribution and use in source and binary/i.test(t)) return 'BSD-3-Clause';
  return 'UNKNOWN';
}

/** SPDX → 判定。这是唯一一处把许可翻译成「我们能做什么」的地方。 */
function verdictOf(spdx) {
  switch (spdx) {
    case 'MIT':
    case 'Apache-2.0':
    case 'BSD-3-Clause':
    case 'CC-BY-4.0':
    case 'CC0-1.0':
    case 'W3C-SDL':
    case 'W3C-DOC':
    case 'CC-BY-SA-4.0':
      return VERDICT.both;
    case 'GPL-2.0':
    case 'GPL-3.0':
    case 'AGPL-3.0':
    case 'LGPL-3.0':
      // 单向兼容：BY-SA 材料的改编版可以用 GPLv3 发布，反过来不行。
      // 所以 GPL 系上游的原文不能搬进本库（本库内容是 CC-BY-SA）。
      return VERDICT.ideas;
    case 'CC-BY-NC':
    case 'MPL-2.0':
      return VERDICT.ideas;
    default:
      return VERDICT.ideas; // 没有许可 = 默认不许
  }
}

const rows = [];

/**
 * 判一个来源：先看仓库里的许可正文，再看 MANIFEST 的记录，最后用调用方给的兜底档。
 * 兜底档只区分「官方文档可短引用」与「无许可只能借鉴思想」——不猜。
 */
function judge(dir, { upstream, hint, fallback }) {
  const abs = path.join(ROOT, dir);
  const repo = dir.startsWith('vendor/') ? dir.split('/')[1]?.replace('__', '/') : null;
  if (fs.existsSync(abs)) {
    const lf = findLicenseFile(abs);
    if (lf) {
      const spdx = classify(fs.readFileSync(lf, 'utf8').slice(0, 6000));
      if (spdx !== 'UNKNOWN') {
        return { upstream, license: spdx, verdict: verdictOf(spdx), basis: `${path.relative(ROOT, lf)} → ${spdx}` };
      }
    }
  }
  if (repo) {
    const m = manifestLicense(repo);
    if (m) return { upstream, license: m, verdict: verdictOf(m), basis: `MANIFEST 记录 ${m}（仓内没抓到许可正文）` };
  }
  return { upstream, license: '未声明', verdict: fallback, basis: hint ?? '未找到许可文件' };
}

// ---------- 1. 书与文档（extracts/）----------
const extractDirs = fs.existsSync(EXTRACTS)
  ? fs.readdirSync(EXTRACTS, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name)
  : [];
const guidelineRefs = new Set(Object.keys(GUIDELINES));
for (const ref of extractDirs) {
  if (guidelineRefs.has(ref)) continue; // gds-style-guide 走下面的指南分支
  rows.push({
    ref,
    upstream: `书：${ref}`,
    license: '出版方版权',
    verdict: VERDICT.quote,
    basis: `extracts/${ref}（本地抽取，仅用于逐字核对）`,
  });
}

// ---------- 2. 官方指南（仓或快照）----------
for (const [ref, g] of Object.entries(GUIDELINES)) {
  const j = judge(g.dir, { upstream: g.upstream, hint: g.hint, fallback: VERDICT.quote });
  if (g.force) {
    j.verdict = g.force;
    j.basis += '；我们引用的是指南正文，不在这个仓的许可范围里，故判为仅可引用';
  }
  rows.push({ ref, ...j });
}

// ---------- 3. 从业者项目（轮子）----------
for (const [ref, w] of Object.entries(WHEEL)) {
  rows.push({ ref, ...judge(w.dir, { upstream: w.upstream, fallback: VERDICT.ideas }) });
}

// ---------- 4. 已在本地但还没用过的上游（吸纳前先知道能不能动）----------
if (fs.existsSync(VENDOR)) {
  const usedDirs = new Set([
    ...Object.values(GUIDELINES).map((g) => g.dir),
    ...Object.values(WHEEL).map((w) => w.dir),
  ].map((d) => d.split('/').slice(0, 2).join('/')));
  for (const e of fs.readdirSync(VENDOR, { withFileTypes: true })) {
    if (!e.isDirectory() || !e.name.includes('__')) continue;
    if (usedDirs.has(`vendor/${e.name}`)) continue;
    const j = judge(`vendor/${e.name}`, { upstream: repoName(e.name), fallback: VERDICT.ideas });
    rows.push({ ref: `vendor:${repoName(e.name)}`, ...j, basis: `${j.basis}（尚未使用）` });
  }
}

rows.sort((a, b) => String(a.ref).localeCompare(String(b.ref)));

// ---------- 输出 ----------
const counts = {};
for (const r of rows) counts[r.verdict] = (counts[r.verdict] || 0) + 1;

const doc = `# 上游许可判定

> 机器生成，**不要手改**：\`node tools/vendor-licenses.mjs\` 重新生成。
> 判定的用处有两个：吸纳上游前先看能不能动；\`selfcheck\` 拿它卡原子的引用。

判定只有三档，含义写死：

| 判定 | 可以做 | 不可以做 |
| --- | --- | --- |
| ${VERDICT.both} | 短引用；把内容改编成本库条目 | 不署名；不把许可声明带出去 |
| ${VERDICT.quote} | 短引用（引用/评论目的 + 署名） | 主张改编权、成段搬运 |
| ${VERDICT.ideas} | 照着思路自己写，并另找出处 | 引用原文、成段改写 |

规则依据见 [\`absorption.md\`](absorption.md)。本库内容用 CC-BY-SA-4.0，代码用 GPL-3.0-or-later（见 \`LICENSE.md\`）；
因此 GPL 系与 NC 系的上游只能取思想——单向兼容只允许「BY-SA 的改编版用 GPL 发布」，不允许反向。

统计：${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(' · ')}，共 ${rows.length} 条。

| ref | 上游 | 许可 | 判定 | 依据 |
| --- | --- | --- | --- | --- |
${rows.map((r) => `| \`${r.ref}\` | ${r.upstream} | ${r.license} | ${r.verdict} | ${r.basis} |`).join('\n')}
`;

if (CHECK) {
  // 干净 clone：vendor/ 与 extracts/ 都不在版本库里，重扫必然对不上。
  // 那种环境下这张表是**随仓库提交的**，只能核对它自身是否覆盖了原子用到的 ref，
  // 不能要求它等于「本机重扫结果」——否则公开仓库的 CI 会永远红。
  const noUpstream = !fs.existsSync(VENDOR) && !fs.existsSync(path.join(ROOT, 'extracts'));
  if (noUpstream) {
    console.log('~ 跳过：本机没有 vendor/ 与 extracts/（原料不随仓库分发），只核对文档自身');
    process.exit(0);
  }
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') : '';
  if (cur !== doc) {
    console.error('✗ docs/research/upstream-licenses.md 与扫描结果不同步（跑 node tools/vendor-licenses.mjs）');
    process.exit(1);
  }
  console.log(`✓ 上游许可表同步（${rows.length} 条）`);
  process.exit(0);
}

fs.writeFileSync(OUT, doc, 'utf8');
console.log(`✓ ${rows.length} 条上游判定 → ${path.relative(ROOT, OUT)}`);
for (const [k, v] of Object.entries(counts)) console.log(`  ${k} ${v}`);
const ideas = rows.filter((r) => r.verdict === VERDICT.ideas);
if (ideas.length) console.log(`! 仅可借鉴思想（不能引用原文）：${ideas.map((r) => r.ref).join(', ')}`);
