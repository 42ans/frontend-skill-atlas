/**
 * cli.mjs — `scan.mjs` 的命令行外壳。
 *
 * 引擎（scan.mjs）是纯函数；这里负责 argv、找 atoms.json、打印与退出码。
 * 分成两层的原因是宿主（DSH 的 atlas_check）要调引擎但不想要 stdio 与 process.exit。
 *
 * 用法（仓库里）：
 * 用法（入口在哪取决于你在哪跑：仓库里是 `tools/scan.mjs`，发布包里是 `scripts/scan.mjs`）：
 *   node <入口>/scan.mjs <file.html|css ...>
 *   node <入口>/scan.mjs --min=P0 src/
 *   node <入口>/scan.mjs --json
 * 退出码：0 无 P0/P1 · 1 有 P0/P1 · 2 出错
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { scanText } from './scan.mjs';

const RANK = { P0: 0, P1: 1, P2: 2 };

/** 本文件所在目录：仓库里是 <root>/core/scan，插件里是 <plugin>/lib/core/scan。 */
const HERE = path.dirname(fileURLToPath(import.meta.url));

/**
 * atoms.json 的默认候选路径。
 *
 * 两个安装形态、三个可能的数据根：
 *   - 仓库：cwd 是仓库根 → `dist/atoms.json`；或从 `core/scan/` 往上两级也是仓库根；
 *   - 插件：`lib/core/scan/` 往上三级是包根 → `references/atoms.json`。
 *
 * 不做「随便找到一个就用」的猜测：找到的第一个就是唯一的口径，且缺表必须由调用方失败。
 * @returns {string[]} 绝对路径，按优先级
 */
export function defaultCandidates() {
  const roots = [process.cwd(), path.join(HERE, '..', '..'), path.join(HERE, '..', '..', '..')];
  const out = [];
  for (const r of roots) for (const p of ['dist/atoms.json', 'references/atoms.json']) out.push(path.join(r, p));
  return out;
}


/** 把一个 atoms.json 读成 Map。缺表就抛——缺表等于「零命中」的假清白。 */
export function loadAtoms(indexPath) {
  const json = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
  const map = new Map();
  for (const a of json.atoms) map.set(a.id, a);
  return { path: indexPath, atoms: map, count: map.size };
}

/**
 * 按优先级找一个 atoms.json。找不到返回 null（由调用方决定怎么失败）。
 * @param {string[]} candidates 绝对路径，按优先级
 */
export function findAtoms(candidates) {
  return candidates.find((p) => p && fs.existsSync(p)) ?? null;
}

/** 展开目标：文件原样，目录递归取 .css/.html。 */
export function expandTargets(targets) {
  const files = [];
  for (const t of targets) {
    const st = fs.statSync(t);
    if (st.isDirectory()) {
      for (const e of fs.readdirSync(t, { recursive: true })) {
        if (/\.(css|html?)$/i.test(e)) files.push(path.join(t, e));
      }
    } else files.push(t);
  }
  return files;
}

/**
 * 扫一批文件。
 * @param {{targets: string[], atoms: Map<string, object>, min?: 'P0'|'P1'|'P2'}} input
 * @returns {{files: string[], findings: object[], skipped: string[], drifted: string[]}}
 */
export function scanPaths({ targets, atoms, min = 'P2' }) {
  const files = expandTargets(targets);
  let findings = [];
  let skipped = [];
  for (const f of files) {
    const r = scanText(f, fs.readFileSync(f, 'utf8'), atoms);
    findings = findings.concat(r.findings);
    skipped = skipped.concat(r.skipped.map((s) => `${f}: ${s}`));
  }
  findings = findings.filter((f) => RANK[f.severity] <= RANK[min]).sort((a, b) => RANK[a.severity] - RANK[b.severity]);
  // 规则自检：每个出场的 ID 都必须是 scanner，否则说明目录与实现漂移
  const drifted = [...new Set(findings.map((f) => f.id))].filter((id) => atoms.get(id)?.detect !== 'scanner');
  return { files, findings, skipped, drifted };
}

/**
 * 命令行入口。
 * @param {string[]} argv process.argv.slice(2)
 * @param {{candidates?: string[], usage?: string}} [options] 覆盖 atoms.json 候选路径与用法说明
 * @returns {number} 退出码
 */
export function main(argv, { candidates = defaultCandidates(), usage = 'node scan.mjs <file.css|html> [--min=P0] [--json]' } = {}) {
  const targets = argv.filter((a) => !a.startsWith('--'));
  const json = argv.includes('--json');
  const minArg = argv.find((a) => a.startsWith('--min='));
  const min = minArg ? minArg.split('=')[1] : 'P2';
  if (!targets.length) {
    console.error(`usage: ${usage}`);
    return 2;
  }
  const indexPath = findAtoms(candidates);
  if (!indexPath) {
    console.error('✗ 找不到 atoms.json，拒绝给出「没有命中」的结论。');
    for (const c of candidates) console.error(`  找过：${c}`);
    return 2;
  }
  const { atoms } = loadAtoms(indexPath);
  const { files, findings, skipped, drifted } = scanPaths({ targets, atoms, min });

  if (drifted.length) {
    console.error(`✗ 规则与原子不一致（文档/实现漂移）：${drifted.join(', ')}`);
    return 2;
  }
  if (json) {
    console.log(JSON.stringify({ files: files.length, findings, drifted }, null, 2));
  } else {
    console.log(`扫描 ${files.length} 个文件，命中 ${findings.length} 条（≥${min}）\n`);
    for (const f of findings) {
      console.log(`${f.severity} [${f.id}] ${f.file}:${f.line}\n    ${f.msg}\n    ${f.title}\n`);
    }
    if (skipped.length) {
      console.log('— 跳过的检查（信息不足，不猜）—');
      for (const s of [...new Set(skipped)]) console.log(`  · ${s}`);
      console.log('');
    }
    if (!findings.length) console.log('没有命中。注意：干净不等于合格——像素与意图这两层它看不到。');
  }
  return findings.some((f) => f.severity === 'P0' || f.severity === 'P1') ? 1 : 0;
}
