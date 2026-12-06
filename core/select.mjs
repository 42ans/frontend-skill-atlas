/**
 * select.mjs — 在 store 之上回答「哪些模块/分区现在可用」。
 *
 * 配置的形状故意很笨：只记**覆盖值**。
 *   config.modules     { ui: false }     没写的模块 = 开着
 *   config.partitions  { wcag: false }   没写的分区 = 开着
 *
 * 为什么不用「已启用列表」：列表会让升级后的新条目默认关掉（用户什么都没改，内容却少了），
 * 而覆盖值天然是「默认全开，只关你关过的」。设置页写盘时也只写用户动过的那些。
 *
 * @module core/select
 */

/** 只有非 planned 的模块能被加载：planned 模块没有条目，装了技能也没内容可给。 */
export const isReady = (m) => m?.status === 'ready' || m?.status === 'thin';

/** 模块是否启用（planned 模块永远不启用）。 */
export const moduleEnabled = (config, m) => isReady(m) && (config?.modules?.[m.id] ?? true);

/** 分区是否启用（没写就是开）。 */
export const partitionEnabled = (config, slug) => config?.partitions?.[slug] ?? true;

/** 当前可用的模块（按 store 里的顺序）。 */
export const visibleModules = (store, config) => store.modules.filter((m) => moduleEnabled(config, m));

/** 某个模块里的全部原子（不管分区开关）。 */
export const atomsIn = (store, moduleId) => {
  const m = store.moduleById.get(moduleId);
  if (!m) throw new Error(`没有模块 ${moduleId}`);
  return store.atoms.filter((a) => m.domains.includes(a.domain));
};

/**
 * 某个模块里**当前可用**的原子：模块开着，且它所在的分区也开着。
 * 这是所有工具与所有表的唯一口径——工具拒绝的、表里不出现的，必须是同一批。
 */
export const enabledAtoms = (store, config, moduleId) => (moduleEnabled(config, store.moduleById.get(moduleId))
  ? atomsIn(store, moduleId).filter((a) => partitionEnabled(config, a.ref))
  : []);

/**
 * 把原子按主来源分组，得到分区表。
 * @returns {{slug: string, title: string, tier: string, count: number, domains: string[], atoms: object[]}[]}
 *          按条数降序、同数按 slug 升序（表的顺序稳定，才算得清预算）
 */
export function partitionsIn(store, moduleId) {
  const m = store.moduleById.get(moduleId);
  if (!m) throw new Error(`没有模块 ${moduleId}`);
  const groups = new Map();
  for (const a of atomsIn(store, moduleId)) {
    if (!groups.has(a.ref)) groups.set(a.ref, []);
    groups.get(a.ref).push(a);
  }
  return [...groups.entries()]
    .map(([slug, atoms]) => ({
      slug,
      title: store.sources[slug]?.title ?? slug,
      tier: store.sources[slug]?.tier ?? '',
      count: atoms.length,
      domains: [...new Set(atoms.map((a) => a.domain))],
      atoms,
    }))
    .sort((a, b) => b.count - a.count || a.slug.localeCompare(b.slug));
}

/** 已知模块 id 列表，用于报错时给出合法值。 */
export const moduleIds = (store, { readyOnly = false } = {}) => store.modules
  .filter((m) => !readyOnly || isReady(m))
  .map((m) => m.id);

/**
 * 解析用户给的模块名。允许 id，也允许标题（"无障碍"）。
 * @throws 找不到时列出合法值——静默猜一个是最坏的失败方式
 */
export function resolveModule(store, name) {
  const key = String(name ?? '').trim();
  const ready = moduleIds(store, { readyOnly: true }).join(' / ');
  if (!key) throw new Error(`模块不能为空；可用：${ready}`);
  const m = store.moduleById.get(key) ?? store.modules.find((x) => x.title === key);
  // 计划中的模块**存在**但没有条目：说「没有这个模块」会让模型换个名字再试，
  // 而正确的话是「这个模块还没内容，用别的」。
  if (m && !isReady(m)) {
    throw new Error(`模块 ${m.id}（${m.title}）还是计划中的，没有条目可查；可用：${ready}`);
  }
  if (!m) throw new Error(`没有模块「${key}」；可用：${ready}`);
  return m;
}

/**
 * 计划中模块的任务命中：用于 brief 的 `uncovered`——库里没有出处，要说出来。
 * 只做子串匹配（中英混排下分词不可靠），命中即报。
 * @returns {{module: string, title: string, hit: string}[]}
 */
export function plannedHits(store, text) {
  const t = String(text ?? '').toLowerCase();
  const out = [];
  for (const m of store.modules) {
    if (isReady(m)) continue;
    for (const k of m.routing ?? []) {
      if (t.includes(k.toLowerCase())) { out.push({ module: m.id, title: m.title, hit: k }); break; }
    }
  }
  return out;
}

/**
 * 断言某条原子当前可用。工具靠它做**权威闸门**：分区卸载后，模型记得 ID 也不能查。
 * @throws 不可用时说明是模块关了还是分区关了
 */
export function assertAtomUsable(store, config, id) {
  const a = store.atomById.get(id);
  if (!a) throw new Error(`没有 ${id} 这条原子`);
  const m = store.moduleOf(a);
  if (!m) throw new Error(`${id} 的域 ${a.domain} 不属于任何模块`);
  if (!moduleEnabled(config, m)) throw new Error(`模块 ${m.id}（${m.title}）当前关闭，${id} 查不到；先打开这个模块`);
  if (!partitionEnabled(config, a.ref)) throw new Error(`分区 ${a.ref} 当前关闭，${id} 查不到；先打开这个分区`);
  return a;
}

/**
 * 一次解析出「这次调用能用哪些模块」。
 * @param {object} store
 * @param {object} config
 * @param {string|string[]|undefined} requested 用户指定（可空 = 全部可用模块）
 */
export function selectModules(store, config, requested) {
  const list = requested === undefined || requested === null || requested === ''
    ? null
    : (Array.isArray(requested) ? requested : [requested]);
  const visible = visibleModules(store, config);
  if (!visible.length) {
    throw new Error(`所有模块都被关掉了，无法作答。可用模块：${moduleIds(store, { readyOnly: true }).join(' / ')}；先打开至少一个`);
  }
  if (!list) return visible;
  const picked = list.map((n) => resolveModule(store, n));
  const off = picked.filter((m) => !moduleEnabled(config, m));
  if (off.length) throw new Error(`这些模块当前关闭：${off.map((m) => `${m.id}（${m.title}）`).join('、')}；可用：${visible.map((m) => m.id).join(' / ')}`);
  return picked;
}
