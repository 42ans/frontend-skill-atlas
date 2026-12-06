/**
 * brief.mjs — 「这一屏要做哪些决定」。
 *
 * 输入是用户的一句话，输出是一份**短**清单：8–15 条要遵守或要取舍的条目、来源与页码、
 * 以及库里没有出处、只能由模型自己判断的部分（`uncovered`）。
 *
 * 为什么不做完整检索：brief 的预算是一千多 token，它的职责是让模型知道**该去查哪几条**，
 * 不是替它把知识读完。真正的原文靠 `lookup` 一条一条取。
 *
 * 选条目的口径（全部可解释，不藏魔法）：
 *   1. 先按模块筛（用户指定，或全部启用的模块）；
 *   2. 打分 = 基础分（约束 P0 30 / P1 18 / P2 8；建议 6）+ 任务词命中（每个词 +4，最多 +24）；
 *   3. 每个分区最多进 4 条——否则一个任务会被某一本书占满；
 *   4. 一条都没命中时，退回「P0/P1 硬约束」，并在 warnings 里说明这是兜底。
 *
 * @module core/brief
 */
import { atomsIn, enabledAtoms, moduleEnabled, partitionEnabled, plannedHits, selectModules, isReady } from './select.mjs';
import { DOMAIN_LABEL } from './tables.mjs';

// 基础分故意压得比「命中」低：一个不相关的 P1 约束不该压过一条正对题的「建议」。
// 这也是 brief 与「按严重度列清单」的区别——后者不叫 brief。
const BASE = { P0: 10, P1: 6, P2: 2 };
const SUGGESTION = 3;
const HIT_WEIGHT = 3;
const HIT_CAP = 36;
const PER_PARTITION = 3;
const MIN = 8;
const MAX = 15;

/**
 * 太通用的中文二元组：「界面」「设计」「用户」几乎出现在每一条里，留着等于没有排序。
 * 英文不设停用词——术语（contrast、focus、table）恰恰是要匹配的。
 */
const STOP = new Set([
  '界面', '设计', '页面', '用户', '一个', '可以', '需要', '如果', '这样', '如何', '我们', '他们',
  '这个', '那个', '什么', '时候', '东西', '问题', '内容', '做法', '方法', '情况', '地方', '第一',
  '就是', '不是', '还是', '因为', '所以', '而且', '并且', '已经', '没有', '这些', '那些', '怎么',
  '做个', '做一', '帮我', '一下', '我想', '想要', '有点', '感觉', '觉得', '比较', '非常',
]);

/**
 * 把任务句切成检索词：ASCII 词按空白与标点切，中文取字符二元组。
 * 中文分词不可靠，二元组会带来一些噪声，但漏召回比噪声更糟——真正的裁决在打分之后。
 */
export function terms(text) {
  const s = String(text ?? '').toLowerCase();
  const out = new Set();
  for (const w of s.match(/[a-z][a-z0-9'.-]{1,}/g) ?? []) {
    if (w.length >= 3 || w === 'i18n' || w === 'rtl' || w === 'a11y') out.add(w);
  }
  for (const seg of s.match(/[\u3400-\u9fff]+/g) ?? []) {
    if (seg.length === 1) { out.add(seg); continue; }
    for (let i = 0; i + 1 < seg.length; i++) {
      const g = seg.slice(i, i + 2);
      if (!STOP.has(g)) out.add(g);
    }
  }
  return [...out];
}

const base = (a) => (a.stance === 'suggestion' ? SUGGESTION : (BASE[a.severity] ?? 2));

/** 命中火力：标题里命中算 3，摘要里算 1。标题是这条规则的断言，摘要只是补充。 */
function hits(a, words) {
  if (!words.length) return 0;
  const title = a.title.toLowerCase();
  const summary = a.summary.toLowerCase();
  let n = 0;
  for (const w of words) {
    if (title.includes(w)) n += 3;
    else if (summary.includes(w)) n += 1;
  }
  return n;
}

const score = (a, words) => base(a) + Math.min(HIT_CAP, hits(a, words) * HIT_WEIGHT);

/**
 * 生成 brief。
 * @param {object} store
 * @param {object} config 模块/分区开关
 * @param {{task: string, modules?: string|string[], max?: number}} input
 * @returns {object} brief（纯数据，渲染交给宿主）
 */
export function brief(store, config, { task, modules: requested, max = 12 } = {}) {
  const text = String(task ?? '').trim();
  if (!text) throw new Error('task 不能为空：brief 需要知道这次要做什么');
  const limit = Math.max(MIN, Math.min(MAX, Number(max) || 12));

  const picked = selectModules(store, config, requested);
  const words = terms(text);
  const warnings = [];

  // 没指定模块时**推断**：按模块里原子的命中和排序，只留 1–3 个相关的。
  // 为什么不默认全开：全开的 brief 会给「定价页」也推一条「条形图要有零基线」——
  // 那不是知识，是噪声，而噪声会让模型下一次不再看 brief。
  let modules = picked;
  if (requested === undefined || requested === null || requested === '') {
    const rel = picked.map((m) => ({
      m,
      rel: enabledAtoms(store, config, m.id).reduce((n, a) => n + hits(a, words), 0),
    })).sort((x, y) => y.rel - x.rel);
    const top = rel[0]?.rel ?? 0;
    if (top > 0) {
      const keep = rel.filter((x) => x.rel >= Math.max(3, top * 0.34)).slice(0, 3);
      modules = keep.map((x) => x.m);
    } else {
      const fallback = ['ui', 'copy'].map((id) => picked.find((m) => m.id === id)).filter(Boolean);
      modules = fallback.length ? fallback : picked.slice(0, 1);
      warnings.push('任务里没匹配到具体条目，先按默认的 ui + copy 给通用硬约束——如果你的改动不在这两块，用 module 参数指定。');
    }
  }

  const candidates = [];
  for (const m of modules) {
    for (const a of enabledAtoms(store, config, m.id)) candidates.push({ atom: a, module: m, s: score(a, words) });
  }
  if (!candidates.length) {
    throw new Error(`选中的模块没有可用条目（分区都卸载了？）。可用模块：${store.modules.filter((m) => moduleEnabled(config, m)).map((m) => m.id).join(' / ')}`);
  }

  // 命中数：用来判断要不要兜底
  const matched = candidates.filter((c) => hits(c.atom, words) > 0).length;

  const sorted = [...candidates].sort((x, y) => y.s - x.s
    || (x.atom.stance === 'suggestion' ? 1 : 0) - (y.atom.stance === 'suggestion' ? 1 : 0)
    || (x.atom.id < y.atom.id ? -1 : 1));
  const chosen = [];
  const perPart = new Map();
  for (const c of sorted) {
    if (chosen.length >= limit) break;
    const n = perPart.get(c.atom.ref) ?? 0;
    if (n >= PER_PARTITION) continue;
    perPart.set(c.atom.ref, n + 1);
    chosen.push(c);
  }
  // 稳定输出：先约束后建议，同档按 ID
  chosen.sort((x, y) => (x.atom.stance === 'suggestion' ? 1 : 0) - (y.atom.stance === 'suggestion' ? 1 : 0)
    || (x.atom.id < y.atom.id ? -1 : 1));

  if (matched === 0) {
    warnings.push('任务里没匹配到具体条目，下面给的是这个模块的通用硬约束——先看它们，再按需 lookup。');
  }

  const decisions = chosen.map(({ atom: a, module: m }) => ({
    id: a.id,
    title: a.title,
    module: m.id,
    stance: a.stance,
    severity: a.severity || '',
    domain: DOMAIN_LABEL[a.domain] ?? a.domain,
    source: a.ref,
    loc: a.loc || '',
    ...(a.confidence === 'low' ? { confidence: 'low' } : {}),
    ...(a.detect ? { detect: a.detect } : {}),
  }));

  const byModule = new Map();
  for (const { atom, module } of chosen) {
    const k = module.id;
    if (!byModule.has(k)) byModule.set(k, { id: module.id, title: module.title, skill: module.skill, count: 0 });
    byModule.get(k).count++;
  }

  const humanOnly = decisions.filter((d) => d.detect === 'judgment').length;
  const renderOnly = decisions.filter((d) => d.detect === 'render').length;
  if (humanOnly) warnings.push(`${humanOnly} 条只能人工判断（check 判不了）：交付时自己看，不要声称已检查。`);
  if (renderOnly) warnings.push(`${renderOnly} 条要看渲染结果才能判：check 只读源码，量不到它们。`);

  const uncovered = plannedHits(store, text).map((h) => ({
    module: h.module,
    title: h.title,
    why: `任务提到「${h.hit}」，但 ${h.module} 模块是计划中，本库没有出处——这部分按你的判断做，并在交付说明里写明。`,
  }));
  // 没被选中的模块只提一句：逐个列会把 brief 变成目录，而目录在技能里已经有了。
  // 这些模块是装着的、也有出处，只是这次 brief 没带它们——不能算进「本库没有出处」。
  const loaded = new Set(modules.map((m) => m.id));
  const notSelected = store.modules
    .filter((m) => isReady(m) && !loaded.has(m.id) && moduleEnabled(config, m))
    .map((m) => `${m.id}（${m.skill}）`);

  return {
    task: text,
    modules: [...byModule.values()],
    decisions,
    uncovered,
    notSelected,
    warnings,
    counts: {
      atoms: store.atoms.length,
      enabled: candidates.length,
      matched,
      returned: decisions.length,
      humanOnly,
    },
    terms: words.slice(0, 12),
  };
}

/**
 * 把 brief 渲染成模型读的文本。预算约 1.2k tokens。
 * @param {object} b brief()
 * @returns {string}
 */
export function renderBrief(b) {
  const lines = [];
  lines.push(`任务：${b.task}`);
  lines.push(`装的模块：${b.modules.map((m) => `${m.title}（${m.skill}）`).join('、') || '（无）'}`);
  lines.push('');
  lines.push('要遵守或要取舍的条目（按「约束优先、ID 升序」）：');
  for (const d of b.decisions) {
    const tag = d.stance === 'suggestion' ? '建议' : d.severity || 'P2';
    const src = d.loc ? `${d.source} ${d.loc}` : d.source;
    lines.push(`- [${tag}] ${d.id} ${d.title}（${src}）${d.confidence === 'low' ? '〔推断·low〕' : ''}`);
  }
  if (b.uncovered.length) {
    lines.push('');
    lines.push('本库没有出处的部分：');
    for (const u of b.uncovered) lines.push(`- ${u.title}：${u.why}`);
  }
  if (b.notSelected?.length) {
    lines.push('');
    lines.push(`本次没选中的模块（都装着、也有出处，只是没进这份 brief）：${b.notSelected.join('、')}`);
    lines.push('任务涉及就单独用那个技能，不要在这里猜。');
  }
  if (b.warnings.length) {
    lines.push('');
    for (const w of b.warnings) lines.push(`! ${w}`);
  }
  lines.push('');
  lines.push('下一步：要改的那 3–5 条用 atlas_lookup 取原文（断言、体征、修复、页码引文）；写完调 atlas_check。');
  return lines.join('\n');
}
