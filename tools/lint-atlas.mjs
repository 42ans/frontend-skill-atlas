#!/usr/bin/env node
/**
 * lint-atlas.mjs — 原子的机器闸门。
 *
 * 只检查「能被机器判定」的部分：字段、枚举、路径、小节结构、预算、溯源完整性。
 * 不检查「说得对不对」——那个只能靠人复核，脚本假装能判就是造假。
 *
 * 用法：
 *   node tools/lint-atlas.mjs            # 检查 atlas/，有错退出码 1
 *   node tools/lint-atlas.mjs --json     # 输出 JSON
 *   node tools/lint-atlas.mjs --strict   # 把 warning 也当失败（CI 用）
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ATLAS = path.join(ROOT, 'atlas');
const ARGS = new Set(process.argv.slice(2));
const JSON_OUT = ARGS.has('--json');
const STRICT = ARGS.has('--strict');

const TYPES = ['principle', 'rule', 'tell', 'pattern', 'technique', 'token-role', 'check'];
const STANCES = ['suggestion', 'constraint'];
const DOMAINS = ['typography', 'color', 'layout', 'space', 'depth', 'icon', 'dataviz', 'motion', 'a11y', 'copy', 'component', 'system', 'perf', 'tools'];
const PLATFORMS = ['any', 'apple', 'material', 'fluent', 'govuk', 'web'];
const TIERS = ['book', 'guideline', 'standard', 'wheel'];
const DETECTS = ['scanner', 'render', 'judgment'];
const RELATIONS = ['quote', 'paraphrase', 'adaptation'];
const SEVERITIES = ['P0', 'P1', 'P2'];
const REVIEWS = ['unreviewed', 'reviewed'];
const STATUSES = ['draft', 'reviewed', 'stable'];
const SECTIONS = ['断言', '为什么', '体征', '修复', '正例反例', '证据与边界'];
const REQUIRED = ['id', 'type', 'stance', 'title', 'summary', 'domain', 'scope', 'platform',
  'detect', 'source_tier', 'evidence', 'review', 'status'];
// L3 单条预算按来源分级：规范/指南类原子必须带 clause + url + 适用边界，
// 固定开销天生更高；用同一个 800 去卡它们，等于逼着删「什么时候不适用」——那是删证据，不是删冗余。
const L3_BUDGET = { book: 800, wheel: 800, guideline: 1200, standard: 1200 };
const l3Budget = (tier) => L3_BUDGET[tier] ?? 800;

// ---------- 极简 YAML 子集解析（够用即可，不用第三方） ----------

function unquote(s) {
  s = s.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1).replace(/''/g, "'");
  }
  return s;
}

function scalar(s) {
  s = s.trim();
  if (s === '') return '';
  if (s.startsWith('[') && s.endsWith(']')) {
    const inner = s.slice(1, -1).trim();
    return inner === '' ? [] : inner.split(',').map((x) => unquote(x));
  }
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (s === 'null') return null;
  return unquote(s);
}

function parseYaml(lines) {
  const out = {};
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === '' || line.trim().startsWith('#')) { i++; continue; }
    const m = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!m) { i++; continue; }
    const key = m[1];
    const rest = m[2];
    if (rest.trim() !== '') { out[key] = scalar(rest); i++; continue; }
    // 块状：可能是列表，也可能是下一层的键
    const arr = [];
    let obj = null;
    i++;
    while (i < lines.length) {
      const l = lines[i];
      if (l.trim() === '') { i++; continue; }
      const indent = l.match(/^(\s*)/)[1].length;
      if (indent === 0) break;
      const t = l.trim();
      if (t.startsWith('- ')) {
        const item = t.slice(2).trim();
        const kv = item.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
        if (kv) { obj = { [kv[1]]: scalar(kv[2]) }; arr.push(obj); }
        else { obj = null; arr.push(scalar(item)); }
        i++;
      } else {
        const kv = t.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
        if (kv && obj) { obj[kv[1]] = scalar(kv[2]); }
        i++;
      }
    }
    out[key] = arr;
  }
  return out;
}

function splitFrontmatter(text) {
  const norm = text.replace(/^\uFEFF/, '');
  const m = norm.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return null;
  return { yaml: m[1].split(/\r?\n/), body: m[2] };
}

// ---------- 估算 token：CJK 1 字 ≈ 1 token，其余按 4 字符 1 token ----------

function approxTokens(s) {
  const cjk = (s.match(/[\u3000-\u9fff\uff00-\uffef]/g) || []).length;
  const rest = s.length - cjk;
  return Math.ceil(cjk + rest / 4);
}

// ---------- 检查 ----------

// 全库 ID 索引：A17 要用它判断「另见 XXX-07」里的目标是否存在。
// 先扫一遍收集，再逐文件检查——单遍做不到。
let ALL_IDS = new Set();
let ID_PREFIXES = new Set();

function checkFile(abs, rel) {
  const issues = [];
  const add = (level, check, msg) => issues.push({ level, check, msg, file: rel });

  const text = fs.readFileSync(abs, 'utf8');
  const split = splitFrontmatter(text);
  if (!split) { add('error', 'A0', '缺少 YAML frontmatter（--- 包裹）'); return { issues, meta: null }; }

  const fm = parseYaml(split.yaml);
  const body = split.body;

  for (const k of REQUIRED) {
    if (fm[k] === undefined || fm[k] === '' || (Array.isArray(fm[k]) && fm[k].length === 0 && k === 'evidence')) {
      add('error', 'A1', `缺字段 ${k}`);
    }
  }
  if (!Array.isArray(fm.evidence) || fm.evidence.length === 0) add('error', 'A1', 'evidence 必须至少一条');

  const enumCheck = (field, allowed) => {
    const v = fm[field];
    if (v === undefined) return;
    if (!allowed.includes(v)) add('error', 'A2', `${field} = "${v}" 不在枚举内：${allowed.join('/')}`);
  };
  enumCheck('type', TYPES);
  enumCheck('stance', STANCES);
  enumCheck('domain', DOMAINS);
  enumCheck('platform', PLATFORMS);
  enumCheck('source_tier', TIERS);
  enumCheck('detect', DETECTS);
  enumCheck('review', REVIEWS);
  enumCheck('status', STATUSES);
  if (fm.severity !== undefined) enumCheck('severity', SEVERITIES);

  // A3 建议只能来自书或官方规范（standard 也属官方规范）
  if (fm.stance === 'suggestion' && !['book', 'guideline', 'standard'].includes(fm.source_tier)) {
    add('error', 'A3', `stance=suggestion 但 source_tier=${fm.source_tier}；建议只能来自 book/guideline/standard（见 one-furnace §2.7）`);
  }
  // A3b wheel 不得单独支撑建议
  if (Array.isArray(fm.evidence) && fm.evidence.some((e) => e && e.ref === 'wheel') && fm.stance === 'suggestion') {
    add('error', 'A3b', 'wheel 不能支撑 suggestion');
  }

  // A4 严重度只对 constraint / tell
  if (['constraint', 'tell'].includes(fm.stance) && !fm.severity) {
    add('error', 'A4', 'constraint / tell 必须给 severity');
  }
  if (fm.stance === 'suggestion' && fm.severity) {
    add('warn', 'A4b', 'suggestion 不该有 severity（建议不是二元判定）');
  }

  // A5 路径与 ID 一致：atlas/<domain>/<ID>.md
  if (fm.id && fm.domain) {
    const expect = ['atlas', fm.domain, `${fm.id}.md`].join('/');
    if (rel !== expect) add('warn', 'A5', `路径应为 ${expect}`);
  }

  // A6 小节结构
  for (const s of SECTIONS) {
    if (!new RegExp(`^##\\s*${s}\\s*$`, 'm').test(body)) add('error', 'A6', `缺小节 ## ${s}`);
  }
  const order = [];
  for (const line of body.split(/\r?\n/)) {
    const m = line.match(/^##\s*(\S+)\s*$/);
    if (m && SECTIONS.includes(m[1])) order.push(m[1]);
  }
  const expectOrder = SECTIONS.filter((s) => order.includes(s));
  if (order.join('|') !== expectOrder.join('|')) add('error', 'A6b', `小节顺序错：${order.join(' → ')}`);

  // A7 证据小节必须有页码，或是一条带 clause 的规范证据
  const evid = (body.split(/^##\s*证据与边界\s*$/m)[1] || '');
  // split.yaml 是「按行拆好的数组」，必须 join 回字符串再按行锚定，
  // 否则 /^.../m 永远匹配不到，任何规范来源（§4.5 的 clause 路径）都过不了 A7/A14c。
  const hasClause = /^\s+clause:/m.test(split.yaml.join('\n'));
  // `Ch.N` 是给无分页来源（EPUB）用的：按章核验比伪造页码诚实。
  if (!/p\.\s?\d+/.test(evid) && !/Ch\.\s?\d+/i.test(evid) && !hasClause) add('error', 'A7', '证据与边界 里既没有 p.NNN 页码、也没有 Ch.N 章节定位，evidence 也没有 clause（规范来源）');

  // A14 证据行必须是机器可核对的格式：> "英文引文" —— p.NNN 或 —— 条款名
  const EVID_RE = /^>\s*"([^"\n]{15,300})"\s*(?:——|—{1,2}|--|-{2})\s*(\S.*)$/m;
  const evMatch = evid.match(EVID_RE);
  if (!evMatch) {
    add('error', 'A14', '证据行格式不符：需 `> "verbatim quote" —— p.NNN`（书）或 `—— 条款名`（规范）');
  // A14b 引文必须是原文长句。原先只认英文原句——2026-11 开始收中文书之后，这条把逐字抄下来的
  // 中文引文全判成「转述」。真正防「只写转述」的是 verify-atoms：引文必须出现在来源的那一页里，
  // 抄错一个字就 mismatch。所以这里只挡「短到不可能是引文」的，中英文各留一条下限。
  } else if (!/[a-zA-Z]{3,}\s+[a-zA-Z]{3,}/.test(evMatch[1]) && (evMatch[1].match(/[\u4e00-\u9fff]/g) || []).length < 10) {
    add('error', 'A14b', '证据引文必须是原文长句（英文两词以上，或中文十字以上），不能只写转述');
  } else if (!/p\.\s?\d+/.test(evMatch[2]) && !/Ch\.\s?\d+/i.test(evMatch[2]) && !hasClause) {
    add('error', 'A14c', `证据行没有页码或章节定位（—— ${evMatch[2].slice(0, 20)}），也不是带 clause 的规范来源`);
  }

  // A15 设计阈值必须有来源：要么出现在引文里，要么标「应用值」
  // 只抓「像阈值」的数：带小数的（1.5、4.5）或带 px/rem/em 单位的；
  // 100% / 8px 这类纯实现细节不算阈值，不吵。
  const fix = (body.split(/^##\s*修复\s*$/m)[1] || '').split(/^##\s/m)[0];
  const thresholdNums = [...new Set([
    ...[...fix.matchAll(/(\d+\.\d+)/g)].map((m) => m[1]),
    ...[...fix.matchAll(/(?<![\d.])(\d+)\s*(px|rem|em)\b/g)].map((m) => m[1]),
  ])].filter((n) => n.includes('.') || Number(n) >= 10);
  if (thresholdNums.length) {
    const quoted = [...evid.matchAll(/^>\s*"([^"\n]+)"/gm)].map((m) => m[1]).join(' ');
    const missing = thresholdNums.filter((n) => !quoted.includes(n));
    if (missing.length && !/应用值/.test(text)) {
      add('warn', 'A15', `《修复》里的阈值 ${missing.join(', ')} 不在引文中，请确认来源或标注「（应用值，非原书）」`);
    }
  }

  // A8 evidence 字段完整
  if (Array.isArray(fm.evidence)) {
    fm.evidence.forEach((e, idx) => {
      if (!e || typeof e !== 'object') { add('error', 'A8', `evidence[${idx}] 不是映射`); return; }
      for (const k of ['ref', 'loc', 'relation']) {
        if (!e[k]) add('error', 'A8', `evidence[${idx}] 缺 ${k}`);
      }
      if (e.relation && !RELATIONS.includes(e.relation)) add('error', 'A8', `evidence[${idx}].relation = "${e.relation}" 非法`);
      // 规范没有页码：有 clause 就算定位到位，不再要求 p.NNN
      if (e.loc && !/p\.\s?\d+/.test(e.loc) && !/Ch\.\s?\d+/i.test(e.loc) && !e.clause) add('warn', 'A8b', `evidence[${idx}].loc 建议写成 "p.63 / Ch.2"、"Ch.6 / 章标题"（无分页来源），或给 clause（规范来源）`);
    });
  }

  // A9 建议项必须 reviewed 才可 stable
  if (fm.stance === 'suggestion' && fm.status === 'stable' && fm.review !== 'reviewed') {
    add('error', 'A9', 'suggestion 未复核不得 stable');
  }

  // A10 summary 长度 & 预算
  if (typeof fm.summary === 'string') {
    const len = [...fm.summary].length;
    if (len > 40) add('warn', 'A10', `summary ${len} 字，建议 ≤40`);
  }
  const tokens = approxTokens(text);
  const budget = l3Budget(fm.source_tier);
  if (tokens > budget) add('warn', 'A11', `整条 ≈${tokens} tokens，超过 L3 预算 ${budget}（来源 ${fm.source_tier || '未标'}）`);

  // A12 断言 不得为空
  const claim = (body.split(/^##\s*断言\s*$/m)[1] || '').split(/^##\s/m)[0].trim();
  if (claim.length < 8) add('error', 'A12', '断言 为空或过短');

  // A16 情态漂移：原文是「不需要 / 通常 / 可以」，断言写成了「禁止 / 必须」
  // 这是最隐蔽的失真——把优先级建议读成禁令，生成结果就会变素。
  // 词表 2026-11-13 扩过一轮：原先只有 rarely/optional 这类强限定，漏掉了 should/generally/prefer
  // 这些同样会把「通常如此」写成绝对令的软限定。扩完命中从 2 条到 10 条（全部 warn，不阻断）；
  // 若长期超过 20 条，说明该拆成独立报告而不是继续加词。
  const SOFT = /(don'?t need to|don'?t have to|no need to|not necessary|rarely|optional|often|usually|sometimes|might not|you can |you could |should |almost always|recommend|generally|typically|tends to|most cases|prefer )/i;
  // 2026-11-14：中文词表。此前 A16 只认英文。实测：全库 571 行引文里只有 14 行含中文（GDS 那批），
  // clreq 的引文本身就是英文原文（"should be justified"），所以中文词表当前命中 0 条——它是给
  // 将来中文资料留的口子，不是当前的检查缺口（已用临时原子验证过会响）。
  // 「宜」单字先列「不宜」，避免把「宜家」这类词命中。
  const SOFT_CN = /(不宜|宜|一般|通常|尽量|往往|多数|大多|可以|建议|酌情|视情况|尽可能|最好)/;
  const HARD = /(不要|禁止|绝不|必须|一律|永远|不得)/;
  const quoteText = [...evid.matchAll(/^>\s*"([^"\n]+)"/gm)].map((m) => m[1]).join(' ');
  // 放行也要留痕：写 modality_check 说明核对过哪一页、原文什么强度，才跳过（静默豁免等于没查）
  const cleared = typeof fm.modality_check === 'string' && fm.modality_check.trim() !== '';
  const softHit = quoteText.match(SOFT) || quoteText.match(SOFT_CN);
  if (softHit && HARD.test(claim) && !cleared) {
    add('warn', 'A16', `原文有「${softHit[0]}」这类限定，断言却用了绝对表述——确认不是把「不需要」写成了「禁止」（核实后写 modality_check 放行）`);
  }

  // A17 交叉引用必须真实存在。本库大量写「另见 `IDP-05`」，悬空引用会让读者点开一片空白，
  // 而所有闸门都不会响（WCAG-04 曾指向不存在的 WCAG-15，静静躺了很久）。
  // 只校验「前缀是本库已知前缀」的 token，避免把 ISO-8601 这类外部编号误判成原子 ID。
  if (ALL_IDS.size) {
    const dangling = new Set();
    for (const m of body.matchAll(/\b([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-\d+)\b/g)) {
      const id = m[1];
      if (id === fm.id || ALL_IDS.has(id)) continue;
      if (ID_PREFIXES.has(id.replace(/-\d+$/, ''))) dangling.add(id);
    }
    if (dangling.size) add('error', 'A17', `正文引用了不存在的原子：${[...dangling].join(', ')}`);
  }

  return { issues, meta: fm };
}

// ---------- main ----------

if (!fs.existsSync(ATLAS)) {
  console.error('atlas/ 不存在');
  process.exit(1);
}

const files = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!e.name.startsWith('_')) walk(p); }
    else if (e.name.endsWith('.md') && !e.name.startsWith('_')) files.push(p);
  }
};
walk(ATLAS);

const results = [];
const ids = new Map();

// 第一遍：把所有 ID 收进索引，A17 才有办法判断引用是否悬空
for (const f of files) {
  const id = (fs.readFileSync(f, 'utf8').match(/^id:\s*(\S+)/m) || [])[1];
  if (id) ALL_IDS.add(id);
}
ID_PREFIXES = new Set([...ALL_IDS].map((i) => i.replace(/-\d+$/, '')));

for (const f of files) {
  const rel = path.relative(ROOT, f).split(path.sep).join('/');
  const { issues, meta } = checkFile(f, rel);
  results.push(...issues);
  if (meta && meta.id) {
    if (ids.has(meta.id)) {
      results.push({ level: 'error', check: 'A13', file: rel, msg: `ID ${meta.id} 与 ${ids.get(meta.id)} 重复` });
    } else ids.set(meta.id, rel);
  }
}

const errors = results.filter((r) => r.level === 'error');
const warns = results.filter((r) => r.level === 'warn');

if (JSON_OUT) {
  console.log(JSON.stringify({ files: files.length, atoms: ids.size, errors, warns }, null, 2));
} else {
  console.log(`atlas: ${files.length} 个文件, ${ids.size} 个唯一 ID\n`);
  if (results.length === 0) {
    console.log('✅ 全部通过');
  } else {
    for (const r of [...errors, ...warns]) {
      const tag = r.level === 'error' ? '✗' : '!';
      console.log(`${tag} [${r.check}] ${r.file}\n    ${r.msg}`);
    }
    console.log(`\n${errors.length} error, ${warns.length} warning`);
  }
}

process.exit(errors.length > 0 || (STRICT && warns.length > 0) ? 1 : 0);
