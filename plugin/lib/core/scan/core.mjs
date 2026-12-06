/**
 * core.mjs — 扫描器的公共解析层。
 *
 * 为什么抽出来：`scan.mjs` 从 32 条检查长到一百多条时，单文件会变成一锅粥；
 * 而规则最怕的是「同一件事，两个文件里各写一版解析」，最后两版都只对一半。
 * 这里只放**纯函数**：不读文件、不写文件、不 push 任何结论。
 *
 * 纪律（沿用 scan.mjs 的立场）：
 *   - 这是粗略解析，不是 HTML/CSS 解析器。模板字符串、未闭合标签、JS 拼出来的节点都可能走偏。
 *   - 拿不准就 `skip()`，宁可漏报，也不许猜出一个「命中」。
 *   - 每条规则只引用 atlas 里真实存在、且 detect 为 scanner/render 的原子 ID。
 */

// ---------- 颜色 ----------
export const hexToRgb = (h) => {
  h = String(h).replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  if (h.length === 8) h = h.slice(0, 6); // #rrggbbaa
  if (h.length !== 6) return null;
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};

// hsl(210 10% 60%) / hsla(210, 10%, 60%, .8)
export const hslToRgb = (s) => {
  const n = String(s).match(/-?[\d.]+/g);
  if (!n || n.length < 3) return null;
  const h = ((parseFloat(n[0]) % 360) + 360) % 360;
  const sat = parseFloat(n[1]) / 100;
  const lig = parseFloat(n[2]) / 100;
  const c = (1 - Math.abs(2 * lig - 1)) * sat;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lig - c / 2;
  let rgb;
  if (h < 60) rgb = [c, x, 0]; else if (h < 120) rgb = [x, c, 0];
  else if (h < 180) rgb = [0, c, x]; else if (h < 240) rgb = [0, x, c];
  else if (h < 300) rgb = [x, 0, c]; else rgb = [c, 0, x];
  return rgb.map((v) => Math.round((v + m) * 255));
};

export const toRgb = (v) => {
  if (!v) return null;
  v = String(v).trim();
  if (/^#[0-9a-fA-F]{3,8}$/.test(v)) return hexToRgb(v);
  if (/^rgba?\(/i.test(v)) { const n = v.match(/[\d.]+/g); return n && n.length >= 3 ? n.slice(0, 3).map(Number) : null; }
  if (/^hsla?\(/i.test(v)) return hslToRgb(v);
  return null;
};

// 半透明色无法单独判断对比度：真实观感取决于它叠在谁上面
export const hasAlpha = (v) => {
  if (!v) return false;
  const m = String(v).match(/^(?:rgba|hsla)\((.*)\)$/i);
  if (!m) return false;
  const parts = m[1].split(/[,/]/).map((x) => x.trim());
  const a = parts[3];
  return a !== undefined && parseFloat(a) < 1;
};

export const luminance = ([r, g, b]) => {
  const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};

export const contrast = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// 色相/饱和度：渐变检查要判「两端色相隔多远」，纯灰没有色相可言
export const rgbToHsl = ([r, g, b]) => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: null, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
  else if (max === g) h = ((b - r) / d + 2) * 60;
  else h = ((r - g) / d + 4) * 60;
  return { h, s, l };
};

// 色相差取环形最短距离
export const hueGap = (a, b) => { const d = Math.abs(a - b) % 360; return Math.min(d, 360 - d); };

// 纯灰：r=g=b（允许 ±2 的抖动）
export const isGray = ([r, g, b]) => Math.abs(r - g) <= 2 && Math.abs(g - b) <= 2;

// ---------- DOM 粗解析 ----------
// 不是 HTML 解析器，只为「取出某个元素的子树」服务：按同名标签配对，配不上就吃到文末。
// 局限：模板字符串里的标签、未闭合标签、以及把手写标签当文本的情况都会让配对走偏；
// 它给的是线索，不是判决。
export const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
export const lineAt = (text, i) => String(text).slice(0, Math.max(0, i)).split('\n').length;

// 注释、<script>/<style>/<template> 正文里的标签不算结构：抹成等长空白，行号与下标都不变
export const maskNonMarkup = (s) => String(s)
  .replace(/<!--[\s\S]*?-->/g, (c) => c.replace(/[^\n]/g, ' '))
  .replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi, (c) => c.replace(/[^\n]/g, ' '));

export function attrOf(attrs, name) {
  const m = String(attrs || '').match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? (m[1] ?? m[2] ?? m[3]) : null;
}

export function hasAttr(attrs, name) {
  // 前置必须是空白：否则 aria-disabled 会被当成 disabled，data-id 会被当成 id
  return new RegExp(`(?:^|\\s)${name}(?:\\s*=|\\s|$)`, 'i').test(attrs || '');
}

export const hasRole = (attrs, role) =>
  new RegExp(`\\brole\\s*=\\s*(?:["']${role}["']|${role}(?=[\\s>]))`, 'i').test(attrs || '');

// 从开标签位置取整棵子树；返回 attrs 与 inner 的边界
export function elementAt(text, openIndex) {
  const head = /^<([a-zA-Z][\w:-]*)([^>]*)>/.exec(String(text).slice(openIndex));
  if (!head) return null;
  const name = head[1].toLowerCase();
  const attrs = head[2] || '';
  const innerStart = openIndex + head[0].length;
  if (/\/\s*$/.test(attrs) || VOID_TAGS.has(name)) {
    return { name, attrs, innerStart, innerEnd: innerStart, end: innerStart };
  }
  const re = new RegExp(`<(/?)${name}\\b[^>]*>`, 'gi');
  re.lastIndex = innerStart;
  let depth = 1;
  let m;
  while ((m = re.exec(String(text)))) {
    if (m[1] === '/') {
      depth--;
      if (!depth) return { name, attrs, innerStart, innerEnd: m.index, end: m.index + m[0].length };
    } else if (!/\/\s*>$/.test(m[0])) depth++;
  }
  return { name, attrs, innerStart, innerEnd: String(text).length, end: String(text).length };
}

// 可聚焦判定：对齐浏览器默认行为的最小集合，不考虑 CSS 隐藏（那要真渲染）。
// tabIndex：undefined = 没写；-1 = 可编程聚焦但不在 Tab 序列；0/正数 = 在序列里。
export function focusableInfo(name, attrs) {
  const tabIndex = hasAttr(attrs, 'tabindex')
    ? (() => { const n = parseInt(attrOf(attrs, 'tabindex') ?? '0', 10); return Number.isFinite(n) ? n : 0; })()
    : undefined;
  const disabled = hasAttr(attrs, 'disabled');
  const type = (attrOf(attrs, 'type') || '').toLowerCase();
  const native =
    name === 'a' || name === 'area' ? hasAttr(attrs, 'href')
      : name === 'button' ? !disabled
        : name === 'input' ? !disabled && type !== 'hidden'
          : name === 'select' || name === 'textarea' ? !disabled
            : name === 'summary' ? true
              : name === 'audio' || name === 'video' ? hasAttr(attrs, 'controls')
                : false;
  return {
    native,
    hasTabindex: tabIndex !== undefined,
    tabIndex,
    tabbable: tabIndex !== undefined ? tabIndex >= 0 : native,
  };
}

export function focusablesIn(text, from, to) {
  const out = [];
  const src = String(text);
  for (const m of src.slice(from, to).matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>/g)) {
    const name = m[1].toLowerCase();
    const attrs = m[2] || '';
    const info = focusableInfo(name, attrs);
    if (info.native || info.hasTabindex) out.push({ name, attrs, index: from + m.index, ...info });
  }
  return out;
}

export function* elementsWithRole(text, role) {
  const want = new RegExp(`\\brole\\s*=\\s*(?:["']${role}["']|${role}(?=[\\s>]))`, 'i');
  const src = String(text);
  for (const m of src.matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>/g)) {
    if (!want.test(m[2] || '')) continue;
    const el = elementAt(src, m.index);
    if (el) yield { ...el, index: m.index };
  }
}

// 按标签名（或正则）遍历元素，返回开标签位置、attrs 与子树边界。
// `tag` 可以是 'nav' 这样的字面量，也可以是 /^(h[1-6])$/ 这样的正则。
export function* elements(text, tag) {
  const src = String(text);
  const re = tag instanceof RegExp ? tag : new RegExp(`^(?:${tag})$`, 'i');
  for (const m of src.matchAll(/<([a-zA-Z][\w:-]*)([^>]*?)(\/?)>/g)) {
    const name = m[1].toLowerCase();
    if (!re.test(name)) continue;
    // 自闭合与空元素不必找配对
    const el = elementAt(src, m.index);
    if (!el) continue;
    yield { ...el, index: m.index, selfClosing: !!m[3] };
  }
}

// ---------- 文本 ----------
export const decodeEntities = (s) => String(s)
  .replace(/&(?:#8217|rsquo|#39|apos);/gi, "'")
  .replace(/&(?:#8216|lsquo);/gi, "'")
  .replace(/&(?:#8220|ldquo);/gi, '"')
  .replace(/&(?:#8221|rdquo);/gi, '"')
  .replace(/&(?:#8212|mdash);/gi, '—')
  .replace(/&(?:#8211|ndash);/gi, '–')
  .replace(/&(?:#8230|hellip);/gi, '…')
  .replace(/&(?:nbsp|#160);/gi, ' ')
  .replace(/&amp;/gi, '&')
  .replace(/&(?:lt|gt|quot);/gi, ' ')
  .replace(/&[a-z][a-z0-9]*;|&#\d+;/gi, ' ');

// 元素内部 → 纯文本（去标签、解实体、压空白）。只用于「这句话是什么」的判断。
export const textOf = (inner) => decodeEntities(String(inner).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

// 整页可见文本：去掉 script/style/template/注释与所有标签。
export const visibleFrom = (html) => textOf(
  String(html)
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|template|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, ' '),
);

// 页面里的 <script> 正文（不含外链脚本）。判断「有没有写处理逻辑」只能看这里。
export const scriptFrom = (html) => [...String(html).matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
  .filter((m) => !/\bsrc\s*=/i.test(m[0].slice(0, m[0].indexOf('>'))))
  .map((m) => m[1])
  .join('\n');

// 中日韩字符占比：中文排版类规则（CLREQ）只在中文语境里成立，英文页面不该被它们命中。
export const cjkRatio = (s) => {
  const all = String(s).replace(/\s/g, '');
  if (!all) return 0;
  const cjk = (all.match(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g) || []).length;
  return cjk / all.length;
};

// ---------- CSS ----------
// 按规则块解析：只认 `选择器 { 声明 }`，@ 规则整块跳过（嵌套的媒体查询要另写解析，见 TYPO-03 的跳过理由）。
export function parseBlocks(cssText) {
  const out = [];
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m;
  while ((m = re.exec(String(cssText)))) {
    const sel = m[1].trim().split('\n').pop().trim();
    if (!sel || sel.startsWith('@')) continue;
    out.push({ sel, body: m[2], index: m.index });
  }
  return out;
}

// 单条声明的解析：带下标，规则才能定位到行。
// `prop` 传字符串就精确匹配，传正则在整条声明上试。
export function decls(cssText, prop) {
  const out = [];
  const src = String(cssText);
  const test = typeof prop === 'function' ? prop : (p) => p === prop;
  for (const b of parseBlocks(src)) {
    let i = b.index + b.sel.length;
    for (const m of b.body.matchAll(/([\w-]+)\s*:\s*([^;}]+)/g)) {
      if (!test(m[1].toLowerCase(), m[2].trim())) continue;
      out.push({ sel: b.sel, prop: m[1].toLowerCase(), value: m[2].trim(), index: b.index, body: b.body });
    }
  }
  return out;
}

export const varResolver = (varMap) => {
  const resolveVar = (v, depth = 0) => {
    if (!v || depth > 4) return v;
    const vm = String(v).match(/^var\(\s*(--[\w-]+)\s*(?:,\s*([^)]*))?\)$/);
    if (!vm) return String(v).trim();
    return resolveVar((varMap.get(vm[1]) ?? vm[2] ?? '').trim(), depth + 1);
  };
  return resolveVar;
};

// 页面里出现过的全部色值字面量（含 CSS 变量定义），带去重后的 RGB。
export function palette(cssText) {
  const out = [];
  const seen = new Set();
  for (const m of String(cssText).matchAll(/#[0-9a-fA-F]{3,8}\b|\brgba?\([^)]*\)|\bhsla?\([^)]*\)/g)) {
    const rgb = toRgb(m[0]);
    if (!rgb) continue;
    const key = rgb.join(',');
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ raw: m[0], rgb, index: m.index, alpha: hasAlpha(m[0]) });
  }
  return out;
}

// ---------- 上下文 ----------
/**
 * 规则收到的 ctx。所有规则签名一致：`run(ctx)`，靠 ctx.push(行号, ID, 说明) 出声。
 * 规则不许改 ctx，也不许抛异常（registry 会兜住，但兜住等于这条检查当场失效）。
 */
export function makeCtx({ file, text, cssText, blocks, varMap, resolveVar, push, skipped }) {
  const isHtml = /\.html?$/i.test(file);
  const masked = isHtml ? maskNonMarkup(text) : text;
  const visible = isHtml ? visibleFrom(text) : text;
  const script = isHtml ? scriptFrom(text) : '';
  return {
    file, isHtml, text, cssText, blocks, varMap, resolveVar, push, skipped,
    masked, visible, script,
    cjk: cjkRatio(visible),
    lineAt: (i) => lineAt(text, i),
    lineOf: (needle) => {
      const i = String(text).split(/\r?\n/).findIndex((l) => l.includes(needle));
      return i >= 0 ? i + 1 : null;
    },
    els: (tag, from = 0, to = masked.length) => elements(masked.slice(0, to), tag),
    roles: (role) => elementsWithRole(masked, role),
    focusables: () => focusablesIn(masked, 0, masked.length),
    txt: textOf,
    attr: attrOf,
    hasAttr,
    hasRole,
    palette: () => palette(cssText),
    decl: (prop) => decls(cssText, prop),
    skip: (id, reason) => skipped.push(`${id}：${reason}`),
  };
}

// 规则跑完统一走这里：一条规则崩了，只该让这条检查失效，不该让整次扫描失效。
export function safeRun(rule, ctx) {
  try {
    rule.run(ctx);
  } catch (e) {
    ctx.skip(rule.id, `规则异常（${e && e.message ? e.message : e}），本次未判定`);
  }
}
