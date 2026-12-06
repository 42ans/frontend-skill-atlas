/**
 * store.mjs — 知识库的运行时载入层。纯 Node，零宿主依赖。
 *
 * 载入三份数据，并把它们对齐成一张可查询的图：
 *   - `atoms.json`   索引：id / 域 / 立场 / 严重度 / 摘要 / 主来源（`build-atlas` 生成的机器口径）
 *   - `modules/`     模块与来源登记：模块 → 域，来源 → 标题与档位
 *   - `atlas/`       原文（只在 lookup 真要引文时才读，见 readAtom）
 *
 * 为什么要索引与原文分开：索引一次读全（489 条 ≈ 150KB），原文逐条读（≈800B）。
 * 目标不是快，而是**只有一处真话**：索引是生成的，原文是手写的，两者用 ID 对齐。
 *
 * 载入时做的校验（宁可起不来，也不要带着半张表服务）：
 *   1. ID 唯一；
 *   2. 每个原子的域**恰好**属于一个已就绪模块（否则它无处可去，模块表会漏条目）；
 *   3. 每个原子的主来源在 sources 登记里，且档位与原子一致。
 *
 * @module core/store
 */
import fs from 'node:fs';
import path from 'node:path';

// ---------- frontmatter / 小节解析（全库唯一一份） ----------

/** 拆出 `---` 之间的 yaml 与正文。BOM 先去掉，否则第一行匹配不上。 */
export function splitFrontmatter(text) {
  const norm = text.replace(/^\uFEFF/, '');
  const m = norm.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return null;
  return { yaml: m[1], body: m[2] };
}

/** 读一个标量字段（去掉成对引号）。 */
export function field(yaml, key) {
  const m = yaml.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'));
  if (!m) return '';
  return m[1].trim().replace(/^["']|["']$/g, '');
}

/** 读一个 `## 小节` 的正文（到下一个 `##` 为止）。 */
export function section(body, name) {
  const parts = body.split(/^##\s+(.+)$/m);
  for (let i = 1; i < parts.length; i += 2) {
    if (parts[i].trim() === name) return (parts[i + 1] || '').trim();
  }
  return '';
}

/**
 * 读一个「列表型」字段。
 * 两种写法都要认：内联数组 `conflicts: [FORM-14]`，与块写法 `conflicts:` + `  - 一句话`。
 */
export function listField(yaml, key) {
  const lines = yaml.split('\n');
  const start = lines.findIndex((l) => new RegExp(`^${key}:`).test(l));
  if (start < 0) return [];
  const out = [];
  const inline = lines[start].slice(lines[start].indexOf(':') + 1).trim();
  if (inline) {
    if (/^\[.*\]$/.test(inline)) out.push(...inline.slice(1, -1).split(',').map((s) => s.trim()).filter(Boolean));
    else out.push(inline);
  }
  for (let i = start + 1; i < lines.length; i++) {
    const l = lines[i];
    if (/^\s+-\s+/.test(l)) out.push(l.replace(/^\s+-\s+/, '').trim());
    else if (/^\S/.test(l)) break;
  }
  return out;
}

/**
 * 读 `evidence:` 这种对象列表。只认原子用到的形状：
 *   evidence:
 *     - ref: xxx
 *       loc: "..."
 *       relation: quote
 * 不实现完整 YAML——多写一层解析器就多一处会漂的真相。
 */
export function objectList(yaml, key) {
  const lines = yaml.split('\n');
  const start = lines.findIndex((l) => new RegExp(`^${key}:`).test(l));
  if (start < 0) return [];
  const out = [];
  let cur = null;
  for (let i = start + 1; i < lines.length; i++) {
    const l = lines[i];
    if (/^\S/.test(l)) break; // 回到顶层字段
    const item = l.match(/^\s+-\s+([A-Za-z_][\w-]*):\s*(.*)$/);
    if (item) {
      cur = { [item[1]]: unbare(item[2]) };
      out.push(cur);
      continue;
    }
    const kv = l.match(/^\s+([A-Za-z_][\w-]*):\s*(.*)$/);
    if (kv && cur) cur[kv[1]] = unbare(kv[2]);
  }
  return out;
}

const unbare = (v) => v.trim().replace(/^["']|["']$/g, '');

// ---------- 原文 ----------

/**
 * 读一个原子的原文。
 * @param {string} atlasDir 原文根目录
 * @param {{id: string, domain: string}} atom 索引里的条目
 * @returns {{front: object, sections: object, evidence: object[], text: string}}
 */
export function readAtom(atlasDir, atom) {
  const file = path.join(atlasDir, atom.domain, `${atom.id}.md`);
  const text = fs.readFileSync(file, 'utf8');
  const split = splitFrontmatter(text);
  if (!split) throw new Error(`${atom.id}: 没有 frontmatter（${file}）`);
  const y = split.yaml;
  const front = {
    id: field(y, 'id'),
    title: field(y, 'title'),
    summary: field(y, 'summary'),
    domain: field(y, 'domain'),
    type: field(y, 'type'),
    stance: field(y, 'stance'),
    severity: field(y, 'severity'),
    confidence: field(y, 'confidence'),
    tier: field(y, 'source_tier'),
    scope: field(y, 'scope'),
    platform: field(y, 'platform'),
    detect: field(y, 'detect'),
    review: field(y, 'review'),
    status: field(y, 'status'),
  };
  const sections = {};
  for (const name of ['断言', '为什么', '体征', '修复', '正例反例', '证据与边界']) {
    const s = section(split.body, name);
    if (s) sections[name] = s;
  }
  return { front, sections, evidence: objectList(y, 'evidence'), text };
}

// ---------- 布局 ----------

/**
 * 找数据布局。仓库与插件是同一套文件的两种摆放：
 *   仓库：dist/atoms.json + modules/ + atlas/
 *   插件：references/atoms.json + references/modules/ + references/atlas/
 * @param {string[]} bases 候选基准目录（按优先级）
 * @returns {{atomsJson: string, modulesDir: string, atlasDir: string, casesDir: string, base: string}}
 */
export function resolveLayout(bases) {
  for (const base of bases) {
    const repo = {
      base,
      atomsJson: path.join(base, 'dist', 'atoms.json'),
      modulesDir: path.join(base, 'modules'),
      atlasDir: path.join(base, 'atlas'),
      casesDir: path.join(base, 'cases'),
    };
    if (fs.existsSync(repo.atomsJson) && fs.existsSync(repo.modulesDir) && fs.existsSync(repo.atlasDir)) return repo;
    const plugin = {
      base,
      atomsJson: path.join(base, 'references', 'atoms.json'),
      modulesDir: path.join(base, 'references', 'modules'),
      atlasDir: path.join(base, 'references', 'atlas'),
      casesDir: path.join(base, 'references', 'cases'),
    };
    if (fs.existsSync(plugin.atomsJson) && fs.existsSync(plugin.modulesDir) && fs.existsSync(plugin.atlasDir)) return plugin;
  }
  return null;
}

// ---------- 载入 ----------

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));

/**
 * 载入整张 store。
 * @param {ReturnType<typeof resolveLayout>} layout
 * @returns {object} store
 */
export function loadStore(layout) {
  if (!layout) throw new Error('找不到知识库数据（需要 dist/atoms.json 与 modules/，或插件里的 references/ 三件套）');

  const atoms = readJson(layout.atomsJson).atoms;
  const sources = readJson(path.join(layout.modulesDir, 'sources.json'));

  const modules = fs.readdirSync(layout.modulesDir)
    .filter((f) => f.endsWith('.json') && f !== 'sources.json')
    .map((f) => readJson(path.join(layout.modulesDir, f)))
    .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));

  // 模块顺序由 modules/<id>.json 的 `order` 定（人与文档都按这个顺序看），没写的按 id
  modules.sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.id.localeCompare(b.id));

  const problems = [];

  // 1. ID 唯一
  const atomById = new Map();
  for (const a of atoms) {
    if (atomById.has(a.id)) problems.push(`重复 ID：${a.id}`);
    atomById.set(a.id, a);
  }

  // 2. 域 → 模块（唯一）
  const moduleByDomain = new Map();
  for (const m of modules) {
    for (const d of m.domains ?? []) {
      if (moduleByDomain.has(d)) problems.push(`域 ${d} 同时属于 ${moduleByDomain.get(d)} 与 ${m.id}`);
      moduleByDomain.set(d, m.id);
    }
  }
  const moduleById = new Map(modules.map((m) => [m.id, m]));
  for (const a of atoms) {
    const mid = moduleByDomain.get(a.domain);
    if (!mid) problems.push(`${a.id} 的域 ${a.domain} 不属于任何模块`);
  }

  // 3. 来源登记
  // 档位（book/guideline/standard/wheel）是登记表的口径，用于分组与许可展示；
  // 原子自己的 `source_tier` 才是它引用时用的档位。两者**允许不一致**：clreq 是 W3C 规范，
  // 但本库核它用的是本地 PDF 快照的页码，于是有的原子记 standard、有的记 book。
  // 不一致不当错误，只汇总成 tierNotes——由打表的构建脚本打印出来，别让它消失。
  const KNOWN_TIERS = new Set(['book', 'guideline', 'standard', 'wheel']);
  const tierNotes = [];
  const tiersSeen = new Map();
  for (const a of atoms) {
    const s = sources[a.ref];
    if (!s) { problems.push(`${a.id} 的主来源 ${a.ref} 没有登记`); continue; }
    if (!KNOWN_TIERS.has(s.tier)) problems.push(`来源 ${a.ref} 的档位 ${s.tier} 不是 book/guideline/standard/wheel`);
    if (!KNOWN_TIERS.has(a.tier)) problems.push(`${a.id} 的档位 ${a.tier} 不是 book/guideline/standard/wheel`);
    if (!tiersSeen.has(a.ref)) tiersSeen.set(a.ref, new Map());
    const m = tiersSeen.get(a.ref);
    m.set(a.tier, (m.get(a.tier) || 0) + 1);
  }
  for (const [ref, m] of tiersSeen) {
    if (m.size > 1) {
      const parts = [...m].sort((x, y) => y[1] - x[1]).map(([t, n]) => `${t}=${n}`);
      tierNotes.push(`${ref}：原子的档位不一致（${parts.join(' / ')}），登记表记 ${sources[ref].tier}`);
    }
  }

  if (problems.length) {
    const err = new Error(`知识库数据不自洽（${problems.length} 处）：\n  ${problems.slice(0, 12).join('\n  ')}`);
    err.problems = problems;
    throw err;
  }

  return {
    layout,
    atoms,
    atomById,
    modules,
    moduleById,
    moduleByDomain,
    sources,
    tierNotes,
    moduleOf: (atomOrId) => {
      const a = typeof atomOrId === 'string' ? atomById.get(atomOrId) : atomOrId;
      return a ? moduleById.get(moduleByDomain.get(a.domain)) : undefined;
    },
    readAtom: (id) => {
      const a = atomById.get(id);
      if (!a) throw new Error(`没有 ${id} 这条原子`);
      return readAtom(layout.atlasDir, a);
    },
    loadCases: () => {
      const p = path.join(layout.casesDir, 'index.json');
      if (!fs.existsSync(p)) return [];
      return readJson(p).cases ?? [];
    },
  };
}
