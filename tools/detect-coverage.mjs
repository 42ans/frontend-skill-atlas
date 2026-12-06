#!/usr/bin/env node
/**
 * detect-coverage.mjs — 「谁负责判这条」的唯一口径。
 *
 * 背景：原子的 `detect` 曾经是声明，不是承诺——113 条写着 scanner，只有 32 条真有检查。
 * 2026-11-14 逐条判定之后（docs/research/detectability.md），这里把它变成可验证的不变量：
 *
 *   scanner  → 必须在 core/scan/scan.mjs 的内联规则或 core/scan/rules/*.mjs 里登记
 *   render   → 能自动量的必须登记在 tools/render-check.mjs 的 OWN 清单里；
 *              登记不进去的**不是欠账，是交人验收的清单**（体征就是观察项）。
 *              本工具只报数，不把「没写探针」判成失败：探针写不写是选择，不是欠债。
 *   judgment → 不要求机器检查；人看
 *
 * 退出码：0 通过 · 1 有 scanner 缺口或漂移
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

const atoms = JSON.parse(read('dist/atoms.json')).atoms;

// scan 引擎里的内联规则
const inline = [...new Set(
  [...read('core/scan/scan.mjs').matchAll(/push\([^,]*,\s*'([A-Z][^']*)'/g)].map((m) => m[1]),
)];

// 模块化规则：从各模块读 rules 的 id（不 import，避免把 runtime 依赖带进这个纯检查）
const rulesDir = path.join(root, 'core', 'scan', 'rules');
const registered = fs.existsSync(rulesDir)
  ? fs.readdirSync(rulesDir).filter((f) => f.endsWith('.mjs')).flatMap((f) => {
    const src = fs.readFileSync(path.join(rulesDir, f), 'utf8');
    return [...src.matchAll(/\bid:\s*'([A-Z][A-Z0-9]+-[A-Z0-9-]+)'/g)].map((m) => m[1]);
  })
  : [];

// render-check 的 OWN 清单
const renderSrc = read('tools/render-check.mjs');
const ownMatch = renderSrc.match(/const OWN = new Set\(\[([\s\S]*?)\]\)/);
const rendered = ownMatch
  ? [...ownMatch[1].matchAll(/'([A-Z][A-Z0-9]+-[A-Z0-9-]+)'/g)].map((m) => m[1])
  : [];

const scannerImpl = new Set([...inline, ...registered]);
const renderImpl = new Set(rendered);
const byDetect = (d) => atoms.filter((a) => a.detect === d);

const scannerAtoms = byDetect('scanner');
const renderAtoms = byDetect('render');
const judgmentAtoms = byDetect('judgment');

const scannerGap = scannerAtoms.filter((a) => !scannerImpl.has(a.id)).map((a) => a.id);
const renderGap = renderAtoms.filter((a) => !renderImpl.has(a.id)).map((a) => a.id);

// 漂移：登记在案的 ID 必须真的以对应的 detect 存在
const idSet = new Map(atoms.map((a) => [a.id, a]));
const drift = [
  ...[...scannerImpl].filter((id) => !idSet.has(id) || idSet.get(id).detect !== 'scanner').map((id) => `${id}（规则引用了不存在或非 scanner 的原子）`),
  ...[...renderImpl].filter((id) => !idSet.has(id) || idSet.get(id).detect !== 'render').map((id) => `${id}（render-check 引用了不存在或非 render 的原子）`),
];

const pad = (s, n) => String(s).padEnd(n);
console.log(`\n可检测性覆盖（atlas 共 ${atoms.length} 条）\n`);
console.log(`  ${pad('方式', 10)}${pad('声明', 8)}${pad('有检查', 10)}说明`);
console.log(`  ${pad('scanner', 10)}${pad(scannerAtoms.length, 8)}${pad(scannerImpl.size, 10)}须为 0 缺口`);
console.log(`  ${pad('render', 10)}${pad(renderAtoms.length, 8)}${pad(renderImpl.size, 10)}能自动量的条数；其余交人验收`);
console.log(`  ${pad('judgment', 10)}${pad(judgmentAtoms.length, 8)}${pad('—', 10)}人看`);

if (scannerGap.length) {
  console.log(`\n✗ scanner 声明了却没人判（${scannerGap.length}）：${scannerGap.join(' ')}`);
} else {
  console.log(`\n✓ scanner ${scannerAtoms.length}/${scannerAtoms.length} 全部有检查`);
}

if (renderGap.length) {
  console.log(`· 另 ${renderGap.length} 条交人验收（不写探针，按原子的「体征」逐条看）：${renderGap.slice(0, 12).join(' ')}${renderGap.length > 12 ? ' …' : ''}`);
}

if (drift.length) {
  console.log(`\n✗ 漂移（${drift.length}）：`);
  for (const d of drift) console.log(`  · ${d}`);
}

const failed = scannerGap.length > 0 || drift.length > 0;
console.log(`\n${failed ? '✗ 失败' : '✓ 通过'}\n`);
process.exit(failed ? 1 : 0);
