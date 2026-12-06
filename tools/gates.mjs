#!/usr/bin/env node
/**
 * gates.mjs — 一条命令跑完所有闸门。
 *
 * 为什么要有它：2026-11-15 收尾时发现，`build-atlas --check` 当时只校验预算、
 * 不看 dist 内容，于是「dist 已同步」这句话可以是假的（实际 `dist/skills/ui-design/SKILL.md`
 * 写着 447 条，真实 456）。跑闸门的人和写库的人是同一个，少跑一道就会把旧数字发出去。
 * 把「哪几道」写进工具，比写进人脑可靠。
 *
 * 用法：
 *   node tools/gates.mjs            # 只校验（不写任何文件）
 *   node tools/gates.mjs --fix      # 先重建 dist/、技能表与 plugin/，再校验
 *   node tools/gates.mjs --browser  # 额外跑 render-check --selftest（要 Chrome）
 *
 * 退出码：任一道红即 1。
 *
 * `plan()` 把「这次要跑哪几道」变成可读的数据：`selfcheck` 用它校验 README / HANDOFF
 * 里写的「N 道闸门」——那个数字曾经从十一道漂到十道又漂回来，而没有任何工具量过它。
 */
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * 算出这次要跑的闸门清单（纯函数，不执行任何命令）。
 * @param {{fix?: boolean, browser?: boolean}} options
 * @returns {{label: string, script: string, args: string[]}[]}
 */
export function plan({ fix = false, browser = false } = {}) {
  const steps = [];
  const add = (label, script, args = []) => steps.push({ label, script, args });

  // 前三道是**重建**：它们让后面九道校验的是这次的内容，而不是上一轮的产物。
  // 顺序有依赖：技能表先重建（`build-tables` 写 `skills/*/index.md`），`build-atlas` 才能把
  // 完整的 `skills/` 抄进 `dist/`，最后 `build-plugin` 消费 `dist/`。反过来的话，
  // `dist/skills/*/index.md` 会停在上一版——2026-11-15 就是这么让 `--fix` 自己造出一次漂移的。
  if (fix) {
    add('重建技能表', 'build-tables.mjs');
    add('重建 dist', 'build-atlas.mjs');
    add('重建 plugin', 'build-plugin.mjs');
  }
  add('引文逐字核对', 'verify-atoms.mjs');
  add('结构 lint', 'lint-atlas.mjs');
  add('dist 与源同步', 'build-atlas.mjs', ['--check']);
  add('技能表同步', 'build-tables.mjs', ['--check']);
  add('plugin 与源同步', 'build-plugin.mjs', ['--check']);
  add('core 纯度', 'core-purity.mjs');
  add('文档数字自洽', 'selfcheck.mjs');
  add('检测覆盖', 'detect-coverage.mjs');
  add('扫描规则回归', 'scan-test.mjs');
  add('插件自洽', 'plugin-test.mjs');
  add('许可边界', 'license-check.mjs');
  add('上游许可表', 'vendor-licenses.mjs', ['--check']);
  if (browser) add('渲染检查自测', 'render-check.mjs', ['--selftest']);
  return steps;
}

/** 直接跑：node tools/gates.mjs [--fix] [--browser] */
function main() {
  const FIX = process.argv.includes('--fix');
  const BROWSER = process.argv.includes('--browser');
  const steps = plan({ fix: FIX, browser: BROWSER });

  const failed = [];
  for (const [i, s] of steps.entries()) {
    const r = spawnSync(process.execPath, [path.join('tools', s.script), ...s.args], { encoding: 'utf8' });
    const lines = `${r.stdout || ''}${r.stderr || ''}`.trim().split('\n').map((l) => l.trimEnd()).filter(Boolean);
    const ok = r.status === 0;
    // 绿的时候取最后一句带 ✓ 的（否则 verify-atoms 会显示成「✗ mismatch 0」，看着像红的）
    const tail = ok ? ([...lines].reverse().find((l) => l.includes('✓')) || lines.at(-1) || '') : lines.at(-1) || '';
    console.log(`${ok ? '✓' : '✗'} ${String(i + 1).padStart(2)} ${s.label.padEnd(14)} ${tail}`);
    if (!ok) {
      failed.push(s.label);
      for (const l of lines.slice(-6)) console.log('     ' + l);
    }
  }
  console.log(`\n${failed.length ? '✗' : '✓'} ${steps.length - failed.length}/${steps.length} 道闸门通过${failed.length ? `：${failed.join(' / ')}` : ''}`);
  if (failed.length && !FIX) console.log('（改过内容就先 --fix：只校验不重建，等于拿旧产物过闸门）');
  return failed.length ? 1 : 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
