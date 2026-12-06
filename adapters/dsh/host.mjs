/**
 * host.mjs — DSH 适配层：把 core 的知识服务注册成一个技能提供者 + 三个工具。
 *
 * 这一层只做胶水，不含知识逻辑（知识全在 core/）。它负责三件事：
 *   1. 把 `skills/<技能>/SKILL.md` 交出去；`get()` 时把**当前开关下**的模块目录插进正文——
 *      这是「表随加载/卸载自动变」的唯一落点（安装目录是共享的，不能改写文件）；
 *   2. 注册 atlas_brief / atlas_lookup / atlas_check 三个工具，参数校验交给 DSH，业务交给 core；
 *   3. 声明配置：知识库目录、默认条数、模块与分区开关。全部是 schemastery 的 `.volatile()`
 *      字段——只有 volatile 字段会出现在 DSH 设置面板里，而且写入是**就地更新**（插件不重启，
 *      下一次工调用就看到新值）。设置页由 client.mjs 自己画，所以这里 `configure({ auto: false })`
 *      关掉按 schema 自动生成的那一页。
 *
 * @module adapters/dsh/host
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import z from '@deepseek-ai/schemastery';
import { defineTool } from '@deepseek-ai/dsh-tools';
import { BUNDLED_SKILL_RANK } from '@deepseek-ai/dsh-skill';

import { loadStore, resolveLayout } from '../../core/store.mjs';
import { indexBlock, INDEX_MARKER, approxTokens } from '../../core/tables.mjs';
import { brief, renderBrief } from '../../core/brief.mjs';
import { lookupAtoms, lookupCase, renderLookup } from '../../core/lookup.mjs';
import { check, renderCheck } from '../../core/check.mjs';

/** 本包在 ctx.skills 上的提供者名。`runtime` 是保留名，不能用。 */
const PROVIDER_NAME = 'frontend-atlas';

/** 包根：技能正文里的相对路径以它为基准（tool-skill 会这么告诉模型）。 */
const PKG_DIR = fileURLToPath(new URL('..', import.meta.url));
const SKILLS_DIR = path.join(PKG_DIR, 'skills');
const RESOURCE_BASE = { kind: 'directory', path: PKG_DIR };

/** 启动技能：不属于任何模块，永远列出。 */
const ENTRY_SKILL = 'frontend-design';

/** DSH 注册表只接受 kebab-case 的技能名。 */
const NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** 只解析顶层 `key: value` 就够——SKILL.md 的 frontmatter 就这么点东西。 */
function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+):[ \t]*(.*)$/);
    if (!kv) continue;
    out[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, '');
  }
  return out;
}

// ---------- store：按知识库目录缓存，进程内复用 ----------
/** 知识库目录 → store。键是配置里的 `libraryPath`（空串 = 用本包内置的那份）。 */
const stores = new Map();

/**
 * 取 store。配置里给了知识库目录就用它，否则用本包 `references/`。
 * 缓存按目录分键：用户把地址改到另一份克隆，下一次调用就该读新的，不必重启。
 * @param {string} libraryPath 配置里的知识库目录（空串 = 内置）
 */
function getStore(libraryPath = '') {
  const key = libraryPath || '';
  const hit = stores.get(key);
  if (hit) return hit;
  const layout = resolveLayout(key ? [key, PKG_DIR, process.cwd()] : [PKG_DIR, process.cwd()]);
  if (!layout) {
    throw new Error(key
      ? `知识库目录里没有数据：${key}（需要 dist/atoms.json + modules/ + atlas/，或 references/ 三件套）`
      : '知识库载入失败：本包 references/ 不完整，重装插件');
  }
  let store;
  try {
    store = loadStore(layout);
  } catch (e) {
    throw new Error(`知识库载入失败（${key || '内置 references/'}）：${e.message}`);
  }
  stores.set(key, store);
  return store;
}

// ---------- 配置 ----------

/** `atlas_brief` 的条数区间，与 schema、设置页共用一套数。 */
export const MIN_DECISIONS = 8;
/** 见 {@link MIN_DECISIONS}。 */
export const MAX_DECISIONS = 15;
/** 不传 `max` 时给几条。 */
export const DEFAULT_DECISIONS = 12;

/**
 * 配置：**全部字段都是 `.volatile()`**。
 *
 * volatile 是这里唯一的正确选择，两个原因：
 *   1. DSH 设置面板只投影 volatile 字段（`dsh-settings` 的 `volatileForm`），非 volatile 字段
 *      根本不会出现在页面上；
 *   2. volatile 写入是「稳定引用 + 就地更新」，插件不用重启，下一次工具调用就读到新值。
 *
 * 代价：volatile 字段的值必须用 `get()` 取，直接 `config.modules['ui']` 拿到的是空对象
 * （2026-11 实测；`plugin-test` 里有断言盯着这条）。所以本文件里没有一处直接读 `config.x`，
 * 统统走 {@link readConfig}。
 */
export const Config = z.object({
  modules: z.dict(z.boolean()).default({}).volatile()
    .description('模块开关：写成 { "ui": false } 就关掉视觉效果。没写的模块视为开启。设置页里是逐模块的开关。'),
  partitions: z.dict(z.boolean()).default({}).volatile()
    .description('分区（来源）开关：写成 { "wcag": false } 就卸载 WCAG。没写的分区视为开启。只在 cordis.patch.yml 里改。'),
  libraryPath: z.string().default('').volatile()
    .description('知识库地址：留空用本插件内置的 references/。填本仓库克隆的绝对路径，就能跟随更新而不必重装插件。'),
  defaultMax: z.number().default(DEFAULT_DECISIONS).min(MIN_DECISIONS).max(MAX_DECISIONS).step(1).volatile()
    .description('atlas_brief 默认给几条决定（8–15）。调用时显式传 max 仍然优先。'),
});

/** 取 volatile 字段的值；拿到普通值时原样返回。 */
const valueOf = (value) => (value !== null && typeof value === 'object' && typeof value.get === 'function' ? value.get() : value);

/**
 * 把（可能全是 volatile 的）原始配置摊平成普通对象。
 * 返回的形状与 `core/select.mjs` 期望的一致：`{ modules, partitions }`，另外带上两个界面字段。
 * @param {object} config apply() 拿到的配置
 */
export function readConfig(config) {
  const modules = valueOf(config?.modules);
  const partitions = valueOf(config?.partitions);
  const libraryPath = valueOf(config?.libraryPath);
  const rawMax = Number(valueOf(config?.defaultMax));
  return {
    modules: modules !== null && typeof modules === 'object' ? modules : {},
    partitions: partitions !== null && typeof partitions === 'object' ? partitions : {},
    libraryPath: typeof libraryPath === 'string' ? libraryPath.trim() : '',
    // schema 已经卡了 8–15，这里再夹一次：配置文件是人手写的，`!!js` 表达式也能算出界值。
    defaultMax: Number.isFinite(rawMax)
      ? Math.min(MAX_DECISIONS, Math.max(MIN_DECISIONS, Math.round(rawMax)))
      : DEFAULT_DECISIONS,
  };
}

/** 技能名 → 模块（从 modules/*.json 的 skill 字段来，不写死）。 */
function skillToModule(store) {
  const map = new Map();
  for (const m of store.modules) if (m.skill) map.set(m.skill, m);
  return map;
}

/**
 * 列出技能。
 * 关掉的模块**不列**：它的技能一打开只会给人一张空目录，比不出现更坏。
 */
async function discover(config) {
  const cfg = readConfig(config);
  let entries;
  try {
    entries = await fs.readdir(SKILLS_DIR, { withFileTypes: true });
  } catch {
    return [];
  }
  const store = getStore(cfg.libraryPath);
  const bySkill = skillToModule(store);
  const out = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const file = path.join(SKILLS_DIR, entry.name, 'SKILL.md');
    let text;
    try {
      text = await fs.readFile(file, 'utf8');
    } catch {
      continue; // 目录里没有 SKILL.md：不是技能，跳过
    }
    const fm = parseFrontmatter(text);
    const name = fm.name || entry.name;
    if (!NAME_RE.test(name) || !fm.description) {
      console.warn(`[frontend-atlas] 跳过 ${entry.name}：技能名必须是 kebab-case，且 description 不能为空`);
      continue;
    }
    const mod = bySkill.get(entry.name);
    if (mod && cfg.modules[mod.id] === false) continue;
    out.push({
      name,
      description: fm.description,
      invocation: { modelInvocable: true, userInvocable: true },
      provider: PROVIDER_NAME,
      source: 'bundled',
      resourceBase: RESOURCE_BASE,
      rank: BUNDLED_SKILL_RANK,
      locator: new URL(`../skills/${entry.name}/SKILL.md`, import.meta.url),
      // 只有本插件自己用的附加字段：get() 靠它知道该插哪个模块的目录
      _dir: entry.name,
      _module: mod?.id ?? null,
    });
  }
  return out;
}

/**
 * 取正文：把 `<!-- ATLAS:INDEX -->` 换成**当前开关下**的模块目录。
 * 找不到标记就原样返回——宁可少一张表，也不要让整个技能打不开。
 */
async function renderSkill(candidate, config) {
  const dir = candidate._dir;
  const file = dir
    ? path.join(SKILLS_DIR, dir, 'SKILL.md')
    : (candidate.locator ? fileURLToPath(candidate.locator) : '');
  if (!file) throw new Error(`[frontend-atlas] 找不到技能 ${candidate.name} 的指令文件`);
  const body = await fs.readFile(file, 'utf8');
  if (!body.includes(INDEX_MARKER) || !candidate._module) return body;
  const cfg = readConfig(config);
  const store = getStore(cfg.libraryPath);
  try {
    const block = indexBlock(store, candidate._module, cfg, { cases: store.loadCases() });
    return body.replace(INDEX_MARKER, block.markdown);
  } catch (e) {
    return body.replace(INDEX_MARKER, `> 目录生成失败：${e.message}`);
  }
}

const provider = {
  name: PROVIDER_NAME,
  async list() {
    return discover(provider.config);
  },
  async get(candidate) {
    const cfg = provider.config ?? {};
    const content = await renderSkill(candidate, cfg);
    return {
      name: candidate.name,
      description: candidate.description,
      invocation: candidate.invocation,
      provider: PROVIDER_NAME,
      source: 'bundled',
      resourceBase: RESOURCE_BASE,
      content,
    };
  },
};

// ---------- 三个工具 ----------

const TEXT_OUT = {
  schema: { type: 'object', additionalProperties: false, properties: { text: { type: 'string', required: true } } },
  render: (_args, value) => [{ type: 'text', text: value.text }],
};

/** 工具的公共外壳：把参数转给 core，把结果转成 `{text}`。 */
const textTool = ({ name, description, parameters, run }) => defineTool({
  name,
  description,
  parameters,
  output: TEXT_OUT,
  execute: (args) => ({ text: run(args) }),
});

function tools(config) {
  return [
    textTool({
      name: 'atlas_brief',
      description: '写或改任何前端界面前**先调用它**：给它一句话说明这次要做什么，它返回 8–15 条要遵守或要取舍的设计决定（带出处与页码）、本库没有出处的部分、以及哪些只能人看。不调用就直接写 HTML/CSS，等于凭印象设计。也用于判断这次该装哪个模块技能。',
      parameters: {
        task: { type: 'string', required: true, description: '这次要做什么，用用户的原话或一句概括，例如「做一个 SaaS 定价页，三档套餐，中文」。' },
        module: { type: 'string', description: '只从某个模块取（ui / copy / a11y / dataviz / system / ux / motion）。不填就按 task 自动判断 1–3 个模块。' },
        max: { type: 'integer', description: '要几条决定，范围 8–15。不填就用设置里的默认值（出厂 12）。' },
      },
      run: (args) => {
        const cfg = readConfig(config);
        const b = brief(getStore(cfg.libraryPath), cfg, {
          task: args.task,
          modules: args.module,
          // 没给 max 就用设置页里那个默认条数；给了就以调用的为准。
          max: args.max ?? cfg.defaultMax,
        });
        return renderBrief(b);
      },
    }),
    textTool({
      name: 'atlas_lookup',
      description: '取 1–3 条原子的**原文**：断言、为什么、体征、修复、正例反例、《证据与边界》里的逐字引文与页码；或取 1 个案例。模块技能里的表只有一行摘要，摘要不能当依据——要动手改的那几条必须来这里取原文。',
      parameters: {
        ids: { type: 'array', items: { type: 'string' }, description: '原子 ID，最多 3 个，例如 ["RU-CL-05","RU-SP-03"]。' },
        id: { type: 'string', description: '只取一条时可以直接给 ID。' },
        kind: { type: 'string', enum: ['atom', 'case'], description: '取原子还是案例，默认 atom。' },
      },
      run: (args) => {
        const cfg = readConfig(config);
        const store = getStore(cfg.libraryPath);
        if (args.kind === 'case') return renderLookup(lookupCase(store, cfg, args.id ?? args.ids));
        return renderLookup(lookupAtoms(store, cfg, { ids: args.ids, id: args.id }));
      },
    }),
    textTool({
      name: 'atlas_check',
      description: '扫 HTML/CSS 源码，按当前装的模块报命中与修法，并明确说出「还有多少条只能人看」。交付前调用。没有命中**不等于**合格：它只读源码，像素与意图这两层看不到。',
      parameters: {
        path: { type: 'string', description: '要扫的文件或目录（相对当前工作目录）。' },
        code: { type: 'string', description: '直接扫一段 HTML/CSS 字符串（没有文件可扫时用）。' },
        module: { type: 'string', description: '只报某个模块的命中；不填就报全部已装模块。' },
      },
      run: (args) => {
        const cfg = readConfig(config);
        const r = check(getStore(cfg.libraryPath), cfg, { path: args.path, code: args.code, modules: args.module });
        return renderCheck(r);
      },
    }),
  ];
}

/** Cordis 插件名。 */
export const name = 'skill-frontend-atlas';

/** 依赖技能注册表与工具注册表。 */
export const inject = ['skills', 'tools'];

/** 把技能与工具注册进去。 */
export function apply(ctx, config = {}) {
  provider.config = config;
  ctx.skills.registerProvider(() => provider);
  for (const tool of tools(config)) ctx.tools.register(tool);

  // 设置页由 client.mjs 自己画（品牌、许可证、三项配置），所以让 dsh-settings 别再按 schema
  // 自动生成一页——否则同一条目会出现两张表单。没有 settings 服务的组合（headless）照常跑，
  // 只是少一页界面；配置仍然可以在 cordis.patch.yml 里写。
  if (typeof ctx.inject === 'function') {
    ctx.inject(['settings'], (settingsCtx) => {
      settingsCtx.effect(
        () => settingsCtx.settings.configure({ auto: false }, ctx.fiber),
        'frontend-atlas: settings page policy',
      );
    });
  }
}

export { PROVIDER_NAME, parseFrontmatter, discover, approxTokens };
