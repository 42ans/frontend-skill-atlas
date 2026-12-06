/**
 * lookup.mjs — 取原文。这是「能核回出处」的那一层。
 *
 * 表里只有一行摘要；摘要不能当依据。真正能当依据的是这条原子的原文：
 * 断言、体征、修复、正例反例，以及《证据与边界》里的逐字引文与页码。
 *
 * 两条纪律：
 *   1. 一次最多 3 条原子、或 1 个案例——不设上限的话，模型会一次要 20 条，然后一条也不看；
 *   2. 模块或分区被卸载时**直接拒绝**，不因为模型记得 ID 就放行。表只是地图，工具才是闸门。
 *
 * @module core/lookup
 */
import { assertAtomUsable, moduleEnabled, partitionEnabled } from './select.mjs';
import { stanceLabel } from './tables.mjs';

const MAX_ATOMS = 3;
const CUT = 420;

/** 长段截断：保留前 N 字符，并说明被截了——静默截断会被当成全文引用。 */
const cut = (s, n = CUT) => {
  const t = String(s ?? '').trim();
  return t.length > n ? `${t.slice(0, n)}…（已截断，全文见 lookup 之外的原文文件）` : t;
};

/**
 * 取若干条原子。参数怎么给都行：数组、逗号串、或单个。
 * @param {object} store
 * @param {object} config
 * @param {{ids?: string|string[], id?: string}} input
 * @returns {{kind: 'atom', atoms: object[]}}
 */
export function lookupAtoms(store, config, { ids, id } = {}) {
  const raw = ids ?? id;
  const list = (Array.isArray(raw) ? raw : String(raw ?? '').split(/[,，\s]+/))
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean);
  if (!list.length) throw new Error(`要给 ids（最多 ${MAX_ATOMS} 个），例如 ids: ["RU-CL-05","RU-SP-03"]`);
  if (list.length > MAX_ATOMS) {
    throw new Error(`一次最多 ${MAX_ATOMS} 条（给了 ${list.length} 条）。先按表挑出最像这次任务的那几条，再看。`);
  }
  const atoms = [];
  for (const key of list) {
    const a = assertAtomUsable(store, config, key);
    const { front, sections, evidence } = store.readAtom(key);
    const m = store.moduleOf(a);
    atoms.push({
      id: key,
      module: m.id,
      moduleTitle: m.title,
      title: front.title || a.title,
      stance: front.stance || a.stance,
      severity: front.severity || a.severity,
      type: front.type || a.type,
      confidence: front.confidence || '',
      detect: front.detect || a.detect,
      scope: front.scope,
      platform: front.platform,
      claim: sections['断言'] ?? '',
      why: cut(sections['为什么'] ?? ''),
      signs: cut(sections['体征'] ?? ''),
      fix: cut(sections['修复'] ?? ''),
      examples: cut(sections['正例反例'] ?? ''),
      evidence: cut(sections['证据与边界'] ?? '', 700),
      refs: evidence.map((e) => ({ ref: e.ref, loc: e.loc, clause: e.clause, url: e.url, relation: e.relation })),
    });
  }
  return { kind: 'atom', atoms };
}

/**
 * 取 1 个案例。
 * @param {object} store
 * @param {object} config
 * @param {string} idOrSlug
 */
export function lookupCase(store, config, idOrSlug) {
  const cases = store.loadCases();
  if (!cases.length) {
    throw new Error('本库还没有收录案例（cases/ 是空的）。案例不是必需品：按原子的原文做，别自己编一个“书上的例子”。');
  }
  const key = String(idOrSlug ?? '').trim();
  const hit = cases.find((c) => c.id === key) ?? cases.find((c) => (c.aliases ?? []).includes(key));
  if (!hit) throw new Error(`没有案例「${key}」；现有：${cases.map((c) => c.id).join(' / ')}`);
  const m = store.moduleById.get(hit.module);
  if (m && !moduleEnabled(config, m)) throw new Error(`案例 ${hit.id} 属于模块 ${m.id}（${m.title}），该模块当前关闭`);
  const off = (hit.sources ?? []).filter((s) => !partitionEnabled(config, s));
  if (off.length && off.length === (hit.sources ?? []).length) {
    throw new Error(`案例 ${hit.id} 的来源分区（${off.join('、')}）当前都关闭了`);
  }
  return { kind: 'case', case: hit };
}

/**
 * 渲染成模型读的文本。预算约 1.5k tokens。
 * @param {ReturnType<typeof lookupAtoms>|ReturnType<typeof lookupCase>} r
 */
export function renderLookup(r) {
  if (r.kind === 'case') {
    const c = r.case;
    return [
      `案例 ${c.id}：${c.title}（模块 ${c.module}）`,
      c.situation ? `\n场景：${c.situation}` : '',
      c.decision ? `\n做法：${c.decision}` : '',
      c.why ? `\n为什么：${c.why}` : '',
      c.boundary ? `\n边界：${c.boundary}` : '',
      (c.sources ?? []).length ? `\n出处：${c.sources.join('、')}` : '',
      '\n案例是参照，不是模板：对照做法，不要照搬布局。',
    ].filter(Boolean).join('\n');
  }
  const lines = [];
  for (const a of r.atoms) {
    lines.push(`## ${a.id} ${a.title}`);
    lines.push(`${a.moduleTitle} · ${stanceLabel(a)}${a.confidence ? ` · confidence ${a.confidence}` : ''}${a.detect ? ` · 判据 ${a.detect}` : ''}`);
    if (a.claim) lines.push(`\n**断言**：${a.claim}`);
    if (a.why) lines.push(`\n**为什么**：${a.why}`);
    if (a.signs) lines.push(`\n**体征**：${a.signs}`);
    if (a.fix) lines.push(`\n**修复**：${a.fix}`);
    if (a.examples) lines.push(`\n**正例反例**：${a.examples}`);
    if (a.evidence) lines.push(`\n**证据与边界**：${a.evidence}`);
    lines.push('');
  }
  return lines.join('\n');
}
