/**
 * registry.mjs — 规则模块的登记处。
 *
 * 每个模块导出 `rules: [{ id, run(ctx) }]`；id 必须是 atlas 里 detect 为
 * scanner/render 的原子 ID，否则 scan.mjs 的漂移自检会直接失败。
 *
 * 一条规则崩了只让这条检查失效（safeRun 兜住），不影响其余规则与整次扫描。
 */
import { safeRun } from './core.mjs';
import * as typography from './rules/typography.mjs';
import * as copy from './rules/copy.mjs';
import * as component from './rules/component.mjs';
import * as a11y from './rules/a11y.mjs';
import * as dataviz from './rules/dataviz.mjs';
import * as color from './rules/color.mjs';
import * as layout from './rules/layout.mjs';
import * as motion from './rules/motion.mjs';
import * as system from './rules/system.mjs';
import * as cn from './rules/cn.mjs';
import * as tools from './rules/tools.mjs';

export const MODULES = { typography, copy, component, a11y, dataviz, color, layout, motion, system, cn, tools };

export function runRules(ctx) {
  for (const mod of Object.values(MODULES)) {
    for (const rule of mod.rules || []) safeRun(rule, ctx);
  }
}

// 供 scan-test 与自检使用：登记在案的全部 ID。
export function registeredIds() {
  return Object.values(MODULES).flatMap((m) => (m.rules || []).map((r) => r.id));
}
