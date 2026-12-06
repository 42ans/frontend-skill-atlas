/**
 * tables.mjs — 两级表的生成。构建期与运行时共用同一份代码。
 *
 * 为什么要有「两级」：把 142 条 UI 原子排成一张表是 9,000 字符，和它要省的知识同一量级。
 * 所以一级只列**分区**（一行一本书/一份规范），二级才是逐条。
 *
 * 排序：ID 字母序（按 UTF-16 码位比较，不用 localeCompare——它随 ICU 版本变，
 * 生成物就不可复现了）。
 *
 * 运行时只有一级表会变：分区被卸载时，`indexBlock()` 少一行、合计跟着变。
 * 二级表只依赖分区自己，构建期生成一次，永不改。
 *
 * @module core/tables
 */
import { atomsIn, partitionsIn, partitionEnabled, isReady } from './select.mjs';

/** 域的中文标签（表里只用这个，不暴露内部 id）。 */
export const DOMAIN_LABEL = {
  typography: '排版',
  color: '颜色',
  layout: '布局',
  space: '间距',
  depth: '纵深',
  icon: '图标',
  copy: '文案',
  a11y: '无障碍',
  dataviz: '数据',
  motion: '动效',
  component: '交互',
  system: '系统',
};

const TYPE_LABEL = {
  rule: '规则',
  principle: '原则',
  technique: '技巧',
  pattern: '模式',
  tell: '反模式',
  check: '检查',
};

/** 表里那一列：约束写严重度，建议直接写「建议」——挑条目时这是最有用的一个判据。 */
export const stanceLabel = (a) => (a.stance === 'suggestion' ? '建议' : `${TYPE_LABEL[a.type] ?? '约束'} ${a.severity || 'P2'}`);

/** ID 字母序：码位比较，稳定可复现。 */
const byId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

/** 单元格里的 `|` 会打散表格；换行同理。 */
const cell = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\s*\n+\s*/g, ' ').trim();

/**
 * 一级表：模块下的分区目录。
 * 只列**当前启用**的分区（这是运行时裁剪的唯一落点）。
 * @param {object} store
 * @param {string} moduleId
 * @param {object} config 模块/分区开关
 * @param {{cases?: object[]}} [extra] 案例按模块计数
 * @returns {{markdown: string, atoms: number, partitions: number}}
 */
export function indexBlock(store, moduleId, config, { cases = [] } = {}) {
  const m = store.moduleById.get(moduleId);
  if (!m) throw new Error(`没有模块 ${moduleId}`);
  const parts = partitionsIn(store, moduleId).filter((p) => partitionEnabled(config, p.slug));
  const atoms = parts.reduce((n, p) => n + p.count, 0);
  const hidden = partitionsIn(store, moduleId).length - parts.length;
  const casesOf = (slug) => cases.filter((c) => c.module === moduleId && (c.sources ?? []).includes(slug)).length;

  const lines = [];
  if (!isReady(m)) {
    lines.push(`> 本模块**计划中**，库里还没有条目。不要把这里的内容当成依据。`);
    return { markdown: lines.join('\n'), atoms: 0, partitions: 0 };
  }
  if (!parts.length) {
    lines.push(`> 本模块的条目全部被卸载了（分区开关都是关的）。要查这个模块，先打开至少一个分区。`);
    return { markdown: lines.join('\n'), atoms: 0, partitions: 0 };
  }
  lines.push(`共 ${atoms} 条 · ${parts.length} 个分区${hidden ? `（另有 ${hidden} 个分区已卸载）` : ''}`);
  lines.push('');
  lines.push('| 分区 | 条 | 这本书/这份规范贡献什么 |');
  lines.push('| --- | --- | --- |');
  for (const p of parts) {
    const c = casesOf(p.slug);
    lines.push(`| \`${p.slug}\` | ${p.count}${c ? ` + ${c} 案例` : ''} | ${cell(store.sources[p.slug]?.scope ?? p.title)} |`);
  }
  lines.push('');
  lines.push('分区名就是 `tables/<分区名>.md` 的文件名。');
  return { markdown: lines.join('\n'), atoms, partitions: parts.length };
}

/**
 * 二级表：一个分区里的逐条目录，ID 字母序。
 * 只依赖分区自身，所以构建期生成一次，运行时不需要重算。
 */
export function partitionTable(store, moduleId, slug) {
  const m = store.moduleById.get(moduleId);
  if (!m) throw new Error(`没有模块 ${moduleId}`);
  const atoms = atomsIn(store, moduleId).filter((a) => a.ref === slug).sort(byId);
  if (!atoms.length) throw new Error(`模块 ${moduleId} 里没有来自 ${slug} 的条目`);
  const src = store.sources[slug] ?? { title: slug, tier: '', scope: '' };
  const lines = [
    `# ${src.title} · ${atoms.length} 条（模块：${m.title}）`,
    '',
    `> 本表由 \`core/tables.mjs\` 生成，按 ID 字母序。${src.scope ? `这本书/这份规范贡献：${src.scope}。` : ''}`,
    `> 表里只有一行摘要；**要动手改的那 3–5 条**再去 \`lookup\` 取原文（断言、体征、修复、页码引文）。`,
    '',
    '| ID | 标题 | 概述 | 类型 |',
    '| --- | --- | --- | --- |',
  ];
  for (const a of atoms) {
    lines.push(`| \`${a.id}\` | ${cell(a.title)} | ${cell(a.summary)} | ${stanceLabel(a)} |`);
  }
  return `${lines.join('\n')}\n`;
}

/** 技能正文里的占位符：`get()` 会用裁剪过的目录替换它。 */
export const INDEX_MARKER = '<!-- ATLAS:INDEX -->';

/**
 * 把目录塞进技能正文。
 * 找不到标记就抛——静默不替换的话，模型看到的是一份空目录，而没人会发现。
 */
export function renderIndex(body, markdown) {
  if (!body.includes(INDEX_MARKER)) throw new Error(`技能正文缺少 ${INDEX_MARKER} 标记`);
  return body.replace(INDEX_MARKER, markdown);
}

/** 估算一份 markdown 的 token 数：中文按 1 token/字，其余按 4 字符/token。 */
export function approxTokens(s) {
  const cjk = (s.match(/[\u3000-\u9fff\uff00-\uffef]/g) || []).length;
  return Math.ceil(cjk + (s.length - cjk) / 4);
}
