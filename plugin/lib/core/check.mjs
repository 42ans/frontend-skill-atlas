/**
 * check.mjs — 包装扫描器，按「当前装了哪些模块」过滤结果。
 *
 * 为什么要有它：`scan` 是给仓库跑的单机工具，它不知道模块开关，也不知道模型刚装了什么。
 * 工具版要做三件额外的事：
 *   1. 只报**当前可用**的模块的命中，其余进 `skipped` 并说明原因（否则模型会去改一个它根本没装的模块）；
 *   2. 命中项带上「修法」（从原文取，最多 300 字）；
 *   3. 明确报出**机器判不了**的条数——`judgment` 那批只能人看，不许拿 0 命中冒充合格。
 *
 * 起不来就报错，绝不返回「0 命中」：一次假的清白比一次失败贵得多。
 *
 * @module core/check
 */
import fs from 'node:fs';
import path from 'node:path';

import { scanText } from './scan/scan.mjs';
import { enabledAtoms, moduleEnabled, partitionEnabled, selectModules } from './select.mjs';

const RANK = { P0: 0, P1: 1, P2: 2 };
const FIX_CUT = 300;

/** 收集要扫的文件。目录递归取 .css/.html。 */
function collect(targets) {
  const files = [];
  for (const t of targets) {
    if (!fs.existsSync(t)) throw new Error(`路径不存在：${t}`);
    const st = fs.statSync(t);
    if (st.isDirectory()) {
      for (const e of fs.readdirSync(t, { recursive: true })) {
        const p = path.join(t, String(e));
        if (/\.(css|html?)$/i.test(p) && fs.statSync(p).isFile()) files.push(p);
      }
    } else files.push(t);
  }
  return files.sort();
}

/**
 * 跑一次检查。
 * @param {object} store
 * @param {object} config
 * @param {{path?: string, code?: string, modules?: string|string[], min?: 'P0'|'P1'|'P2'}} input
 * @returns {object}
 */
export function check(store, config, { path: target, code, modules: requested, min = 'P2' } = {}) {
  if (!target && !code) throw new Error('要么给 path（文件或目录），要么给 code（一段 HTML/CSS）');
  const picked = selectModules(store, config, requested);
  const pickedIds = new Set(picked.map((m) => m.id));

  // 扫描器要认全部原子（规则靠它取 severity/title），过滤放到扫完之后
  const all = new Map(store.atoms.map((a) => [a.id, a]));

  const units = code ? [{ file: 'inline.html', text: String(code) }] : collect([target]).map((f) => ({ file: f, text: fs.readFileSync(f, 'utf8') }));
  if (!units.length) throw new Error(`在 ${target} 里没找到 .html/.css 文件`);

  let findings = [];
  let skipped = [];
  for (const u of units) {
    const r = scanText(u.file, u.text, all);
    findings = findings.concat(r.findings);
    skipped = skipped.concat(r.skipped.map((s) => `${u.file}: ${s}`));
  }

  const hits = [];
  const filtered = [];
  for (const f of findings) {
    const a = store.atomById.get(f.id);
    if (!a) continue;
    const m = store.moduleOf(a);
    if (!m || !pickedIds.has(m.id)) { filtered.push(`${f.id}（模块 ${m?.id ?? '?'} 这次没扫）`); continue; }
    if (!moduleEnabled(config, m)) { filtered.push(`${f.id}（模块 ${m.id} 关闭）`); continue; }
    if (!partitionEnabled(config, a.ref)) { filtered.push(`${f.id}（分区 ${a.ref} 关闭）`); continue; }
    let fix = '';
    try { fix = (store.readAtom(f.id).sections['修复'] ?? '').trim(); } catch { /* 原文读不到就不给修法，不给假话 */ }
    hits.push({
      id: f.id,
      severity: f.severity,
      module: m.id,
      file: f.file,
      line: f.line,
      message: f.msg,
      title: a.title,
      fix: fix.length > FIX_CUT ? `${fix.slice(0, FIX_CUT)}…` : fix,
    });
  }
  hits.sort((x, y) => RANK[x.severity] - RANK[y.severity] || String(x.file).localeCompare(String(y.file)) || x.line - y.line);
  const shown = hits.filter((h) => RANK[h.severity] <= RANK[min]);

  // 机器判不了的：选中模块里 detect=judgment 的条数（这是「合格」与「没查」的分界）
  let humanOnly = 0;
  for (const m of picked) humanOnly += enabledAtoms(store, config, m.id).filter((a) => a.detect === 'judgment').length;

  return {
    files: units.map((u) => u.file),
    hits: shown,
    skipped,
    filtered,
    humanOnly,
    modules: picked.map((m) => m.id),
    total: { findings: findings.length, shown: shown.length },
  };
}

/**
 * 渲染成模型读的文本。预算约 800 tokens。
 * @param {ReturnType<typeof check>} r
 */
export function renderCheck(r) {
  const lines = [];
  lines.push(`扫描 ${r.files.join('、')}：命中 ${r.total.shown} 条（模块 ${r.modules.join('/')}）`);
  if (r.hits.length) {
    lines.push('');
    for (const h of r.hits) {
      lines.push(`${h.severity} [${h.id}] ${h.file}:${h.line} ${h.title}`);
      lines.push(`  ${h.message}`);
      if (h.fix) lines.push(`  修：${h.fix}`);
    }
  } else {
    lines.push('');
    lines.push('没有命中。**这不等于合格**：扫描器只读 CSS/HTML 源码，像素与意图这两层它看不到。');
  }
  if (r.filtered.length) {
    lines.push('');
    lines.push(`这些命中属于这次没扫的模块，已略过（要处理就在 module 里选上它）：${[...new Set(r.filtered)].slice(0, 8).join('、')}`);
  }
  if (r.skipped.length) {
    lines.push('');
    lines.push('判不了的（信息不足，扫描器不猜）：');
    for (const s of [...new Set(r.skipped)].slice(0, 6)) lines.push(`  · ${s}`);
  }
  lines.push('');
  lines.push(`当前模块里还有 ${r.humanOnly} 条只能人看（judgment）。交付前自己过一遍，不要说“已全部检查”。`);
  return lines.join('\n');
}
