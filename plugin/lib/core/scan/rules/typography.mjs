/**
 * typography — 排版域的静态检查（14 条）。
 *
 * 共同前提
 *   1. 只读源码、不做渲染：判的是「CSS 里声明了什么」与「正文里存了什么字符」，
 *      不是「屏幕上排成什么样」。行宽、行盒、换行位置都不在这里（归 render-check）。
 *   2. 字号换算只有一条保守的链：html/:root → body → 同一规则块；都取不到时按浏览器缺省 16px。
 *      值来自 em、%、clamp()、calc() 或解析不出的 var() 时算不出 px —— 一律 skip，不猜。
 *   3. 中文语境 = ctx.cjk ≥ 0.2（可见文本里的汉字占比）。CLREQ-01/02/07/12/17/21 与 RU-TY-04
 *      只在这类页面里判；英文页面统一 ctx.skip(id, '英文页面不适用')，绝不命中。
 *      CLREQ-22（全角 ASCII）是唯一不加闸门的 CLREQ：全角字符本身就是判据。
 *   4. 「正文容器」= body / html / article / main / p 这几个**标签目标**，外加一条窄类名白名单
 *      （.prose / .content / .article / .post / .entry / .markdown，以及含 prose 的类名）。
 *      白名单之外的纯类名容器（.lede、.card-body）不判——认不出它是不是正文，就不出声。
 *   5. 只看 CSS 规则块（<style> 内容或 .css 文件）：@media 内层、style="" 内联样式、
 *      JS 注入的样式都解析不到。@media 里的声明即使被粗解析漏出来，也会按「断点内的值」剔掉，
 *      不当作全局值判。这些位置上的违例是漏报，不是清白。
 *   6. 行号：cssText 的下标回不到 HTML 里的行号（<style> 前还有一大段头），
 *      所以 CSS 声明按「属性 + 字面值」回查原文行；文本层的命中直接用 ctx.lineAt(下标)，是精确的。
 *
 * 明确不判
 *   - 首行缩进两个字、段间加不加间距（CLREQ-08 / CLREQ-09 已降为 T3：要看文体）
 *   - 横排还是直排（CLREQ-15，T3）
 *   - 渲染后数字与 % 是否拆行（CLREQ-06）、小屏行高（TYPO-03）—— 那是 render-check 的活
 *   - 「两端对齐之后排得好不好看」：只判写没写 left/start，不判排出来的观感
 *   - 字体族、字体文件、字重在中文字体里有没有对应字形
 *   - alt / title / aria-label 等属性值里的文字（CLREQ-17/22 只读正文文本节点）
 *   - 局部小字：.foot p / .timeline p / .dialog-title p 这类段落不是「正文基准」，TYPO-04 不判
 *   - 断点内的值：@media 里的字号、宽度、行高只在该断点生效，不拿来判全局
 *
 * 每条一行
 *   CLREQ-01 中文正文容器写 text-align: left/start，全页又没有一处 justify
 *   CLREQ-02 中文正文容器把 word-spacing 设成非 normal 的非零值
 *   CLREQ-07 样式里用了 hanging-punctuation（中文正文不做行尾悬挂）
 *   CLREQ-12 中文正文 line-height 换算出的倍数 >2.2 或 <1.3
 *   CLREQ-17 正文出现「汉字+空格+中文标点」或「中文标点+空格+汉字」
 *   CLREQ-21 中文正文容器 letter-spacing 非 0（密排被撑开）
 *   CLREQ-22 正文里存着全角拉丁字母或数字（ＡＢＣ１２３），不看页面语言
 *   RU-TY-03 正文容器宽度 ÷ 字号 >90 字符/行（长文行宽失控）
 *   RU-TY-04 中文语境下大字号（≥30px）的行高比 ≥ 小字号（≤20px）的行高比，没有成反比
 *   TYPO-04 全局正文 p/body 的 font-size <15px（.foot p 这类局部小字不判）
 *   TYPO-05 html/:root 的 font-size 用 px 写死
 *   TYPO-06 h1 字号 ÷ 正文字号 <1.8
 *   TYPO-08 全页 font-weight 出现超过 4 种取值
 *   ETS-04 样式表里相邻两档字号只差 1–2px（层级分不开）
 */

// ---------- 常量 ----------

// 中文语境闸门：可见文本里汉字占比低于此值就当英文页面（英文页面占比≈0）
const CJK_MIN = 0.2;

// 正文容器：标签目标只认这几个；类名只放一条窄白名单（成段正文的通行标记），其余不猜
const BODY_TAGS = new Set(['body', 'html', 'article', 'main', 'p']);
const PROSE_CLASS = /^(prose|content|article|post|entry|markdown)$/;

// 引文只覆盖中文停顿号（，、；：）与句末号（。？！），括号/间隔号不代为扩写
const CN_PUNCT = '[，。、；：？！]';
const CJK_CLASS = '[\\u3400-\\u4dbf\\u4e00-\\u9fff\\uf900-\\ufaff]';

// 只认「真写在文本里的空格」：半角空格、NBSP、常见窄空格、全角空格；
// 换行与制表符不算——那是 HTML 源码的缩进，不是排版层加的空格。
const SPACE_CLASS = '(?:[ \\u00a0\\u2002\\u2003\\u2009\\u200a\\u3000]'
  + '|&(?:nbsp|ensp|emsp|thinsp|#160|#x0*a0|#8194|#8195|#8196|#8197|#8198|#8201|#8202|#12288);)';
const RE_CJK_SPACE_PUNCT = new RegExp(`${CJK_CLASS}${SPACE_CLASS}${CN_PUNCT}`, 'i');
const RE_PUNCT_SPACE_CJK = new RegExp(`${CN_PUNCT}${SPACE_CLASS}${CJK_CLASS}`, 'i');

// 全角拉丁字母与数字（不含全角标点：原子边界写明标点不在本条范围）
const FULLWIDTH_ASCII = /[\uff21-\uff3a\uff41-\uff5a\uff10-\uff19]{1,12}/;

const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const round = (n) => Math.round(n * 100) / 100;
const firstNum = (s) => {
  const m = String(s).match(/^[+-]?(?:\d+\.?\d*|\.\d+)/);
  return m ? parseFloat(m[0]) : null;
};

// ---------- 选择器：取「最后一个复合选择器的标签」 ----------
// `.post p` → p；`h1:hover` → h1；`.lede` → 无标签；`p.note` → p。
function lastCompound(sel) {
  const parts = String(sel).trim().split(/[\s>+~]+/).filter(Boolean);
  return parts[parts.length - 1] || '';
}

function targetTag(sel) {
  const last = lastCompound(sel).replace(/::?[a-zA-Z-]+(?:\([^)]*\))?/g, '');
  const m = last.match(/^([a-zA-Z][\w-]*)/);
  return m ? m[1].toLowerCase() : null;
}

function targetTags(sel) {
  return String(sel).split(',').map((s) => targetTag(s)).filter(Boolean);
}

const isBodySel = (sel) => targetTags(sel).some((t) => BODY_TAGS.has(t));

// 正文容器 = 标签目标命中，或最后一个复合选择器的类名落在窄白名单里。
// 白名单只收「成段正文」的通行类名（.prose / .content / .post …），
// 不做模糊匹配：.card-title、.nav-link 这类不会被当成正文。
function proseClasses(sel) {
  return String(sel).split(',').flatMap((s) => {
    const last = lastCompound(s);
    return [...last.matchAll(/\.([\w-]+)/g)].map((m) => m[1].toLowerCase());
  });
}

function isProseSel(sel) {
  if (isBodySel(sel)) return true;
  return proseClasses(sel).some((c) => PROSE_CLASS.test(c) || c.includes('prose'));
}

// 「全局正文段落」：裸 p（全页段落），或正文容器里的 p。
// .foot p、.timeline p、.dialog-title p 这类局部小字不算基准——它们不是「正文」。
function isGlobalP(sel) {
  return String(sel).split(',').some((s) => {
    const last = lastCompound(s).replace(/::?[a-zA-Z-]+(?:\([^)]*\))?/g, '').toLowerCase();
    if (last !== 'p') return false;
    const parts = String(s).trim().split(/[\s>+~]+/).filter(Boolean);
    if (parts.length < 2) return true;
    return isProseSel(parts.slice(0, -1).join(' '));
  });
}

const hasEl = (ctx, tag) => new RegExp(`<${tag}\\b`, 'i').test(ctx.masked);

function hasClass(ctx, cls) {
  const re = /class\s*=\s*["']([^"']*)["']/gi;
  let m;
  while ((m = re.exec(ctx.masked))) {
    if (m[1].split(/\s+/).some((t) => t.toLowerCase() === cls)) return true;
  }
  return false;
}

// ---------- 行号：按「属性 + 字面值」回查原文 ----------
// 同一文件里同一条声明可能出现多次；优先选上方 3 行内出现该选择器的那个位置。
function lineOfCss(ctx, d) {
  const lines = String(ctx.text).split(/\r?\n/);
  const re = new RegExp(`${esc(d.prop)}\\s*:\\s*${esc(String(d.value).trim())}`);
  const sels = String(d.sel || '').split(',').map((s) => s.trim()).filter(Boolean);
  let first = 0;
  for (let i = 0; i < lines.length; i++) {
    if (!re.test(lines[i])) continue;
    if (!first) first = i + 1;
    const near = lines.slice(Math.max(0, i - 3), i).join(' ');
    if (sels.some((s) => near.includes(s))) return i + 1;
  }
  return first; // 找不到就交回 scan.mjs 的选择器/数值回查，不硬编一个行号
}

// ---------- 声明来源 ----------
// core.parseBlocks 不认嵌套：@media / @supports 里的内层块会被当成顶层块解析出来。
// 断点里的值只在该断点生效，当成全局值判就是误报 —— 这类声明一律不算证据（宁可漏报）。
function insideAtRule(cssText, index) {
  const src = String(cssText);
  const stack = [];
  let segStart = 0;
  for (let i = 0; i < Math.min(index, src.length); i++) {
    const c = src[i];
    if (c === '{') {
      stack.push(src.slice(segStart, i).trim().startsWith('@'));
      segStart = i + 1;
    } else if (c === '}') {
      stack.pop();
      segStart = i + 1;
    }
  }
  return stack.some(Boolean);
}

const cssDecls = (ctx, prop) => ctx.decl(prop).filter((d) => !insideAtRule(ctx.cssText, d.index));

// ---------- 字号换算 ----------
// 只认 px / rem / %（% 只在 body、html 这种能确定基准的地方算）；em 依赖父级字号，算不出。
function fontValuePx(ctx, d, root) {
  const s = String(ctx.resolveVar(d.value)).trim().toLowerCase();
  let m = s.match(/^([\d.]+)px$/);
  if (m) return +m[1];
  m = s.match(/^([\d.]+)rem$/);
  if (m) return +m[1] * root;
  m = s.match(/^([\d.]+)%$/);
  if (m) {
    const tags = targetTags(d.sel);
    if (tags.includes('html') || tags.includes('body')) return (+m[1] / 100) * root;
  }
  return null;
}

// html/:root 的根字号，缺省 16px（浏览器默认）
function rootFontPx(ctx) {
  for (const d of cssDecls(ctx, 'font-size')) {
    if (!(targetTags(d.sel).includes('html') || /:root\b/i.test(d.sel))) continue;
    const s = String(ctx.resolveVar(d.value)).trim().toLowerCase();
    let m = s.match(/^([\d.]+)px$/);
    if (m) return +m[1];
    m = s.match(/^([\d.]+)%$/);
    if (m) return (+m[1] / 100) * 16;
    m = s.match(/^([\d.]+)rem$/);
    if (m) return +m[1] * 16;
  }
  return 16;
}

// 某个正文容器的字号：先看同规则块，再退到 body，最后退回根字号。
function proseFontPx(ctx, sel, root) {
  for (const d of cssDecls(ctx, 'font-size')) {
    if (d.sel !== sel) continue;
    const px = fontValuePx(ctx, d, root);
    if (px) return px;
  }
  const tags = targetTags(sel);
  if (tags.includes('body') || tags.includes('html')) return root;
  for (const d of cssDecls(ctx, 'font-size')) {
    if (!targetTags(d.sel).includes('body')) continue;
    const px = fontValuePx(ctx, d, root);
    if (px) return px;
  }
  return root;
}

// line-height → 字号的倍数。normal / 关键字算不出数值，返回 null。
function lineRatio(v, fontPx, root) {
  const s = String(v).trim().toLowerCase();
  if (!s || /^(normal|inherit|initial|unset|revert)$/.test(s)) return null;
  const n = firstNum(s);
  if (n === null) return null;
  if (/px$/.test(s)) return fontPx ? n / fontPx : null;
  if (/%$/.test(s)) return n / 100;
  if (/rem$/.test(s)) return fontPx ? (n * root) / fontPx : null;
  if (/em$/.test(s)) return n; // line-height 的 em 相对自身字号，直接就是倍数
  if (/^[+-]?[\d.]+$/.test(s)) return n;
  return null;
}

// ---------- 文本节点 ----------
// 从 masked 里切出文本节点（下标与原文一一对应，行号可精确回查）。
// code / pre / kbd / samp / textarea 是示例与输入，不算正文。
function proseNodes(ctx) {
  let src = String(ctx.masked);
  src = src.replace(/<(code|pre|kbd|samp|textarea)\b[^>]*>[\s\S]*?<\/\1>/gi, (m) => m.replace(/[^\n]/g, ' '));
  const out = [];
  let last = 0;
  const tagRe = /<[^>]*>/g;
  let m;
  while ((m = tagRe.exec(src))) {
    if (m.index > last) out.push({ start: last, text: src.slice(last, m.index) });
    last = m.index + m[0].length;
  }
  if (last < src.length) out.push({ start: last, text: src.slice(last) });
  return out.filter((n) => n.text.trim());
}

// ---------- 中文语境闸门 ----------
function isChinese(ctx, id) {
  if (ctx.cjk >= CJK_MIN) return true;
  ctx.skip(id, '英文页面不适用');
  return false;
}

// ---------- 规则 ----------
export const rules = [
  // 中文正文原则上两端对齐；体征是正文容器的 text-align 写成 left/start，且全页没有一处 justify。
  {
    id: 'CLREQ-01',
    run(ctx) {
      if (!isChinese(ctx, 'CLREQ-01')) return;
      const bodyAligns = cssDecls(ctx, 'text-align').filter((d) => isProseSel(d.sel));
      if (!bodyAligns.length) {
        ctx.skip('CLREQ-01', '正文容器没有 text-align 声明，判不出对齐方式');
        return;
      }
      const justify = bodyAligns.find((d) => /^justify\b/i.test(String(ctx.resolveVar(d.value)).trim()));
      if (justify) {
        // 已经为正文声明了 justify，left 只可能是局部覆盖；级联结果静态判不了
        ctx.skip('CLREQ-01', `正文容器已有 text-align: justify（${justify.sel}），不按 left 判`);
        return;
      }
      for (const d of bodyAligns) {
        const v = String(ctx.resolveVar(d.value)).trim().toLowerCase();
        if (!/^(left|start)\b/.test(v)) continue;
        ctx.push(lineOfCss(ctx, d), 'CLREQ-01',
          `${d.sel}: text-align: ${v}，中文正文右缘不齐；改 justify`);
      }
    },
  },

  // 中文对齐不止调词距：体征是 word-spacing 被写成非零值。
  {
    id: 'CLREQ-02',
    run(ctx) {
      if (!isChinese(ctx, 'CLREQ-02')) return;
      const ds = cssDecls(ctx, 'word-spacing').filter((d) => isProseSel(d.sel));
      if (!ds.length) {
        ctx.skip('CLREQ-02', '正文容器没有 word-spacing 声明，无从判断');
        return;
      }
      for (const d of ds) {
        const v = String(ctx.resolveVar(d.value)).trim().toLowerCase();
        if (!v || /^(normal|inherit|unset|initial|revert)$/.test(v)) continue;
        const n = firstNum(v);
        if (n === null) {
          ctx.skip('CLREQ-02', `${d.sel}: word-spacing 的 ${d.value} 算不出数值，跳过`);
          continue;
        }
        if (Math.abs(n) < 1e-9) continue; // word-spacing: 0 与 normal 等价
        ctx.push(lineOfCss(ctx, d), 'CLREQ-02',
          `${d.sel}: word-spacing: ${v}，中文行内被均匀撑开；改回 normal`);
      }
    },
  },

  // 中文出版物多数不做行尾悬挂：只要样式里出现 hanging-punctuation 且不是 none 就报。
  {
    id: 'CLREQ-07',
    run(ctx) {
      if (!isChinese(ctx, 'CLREQ-07')) return;
      for (const d of cssDecls(ctx, 'hanging-punctuation')) {
        const v = String(ctx.resolveVar(d.value)).trim().toLowerCase();
        if (!v || /^none\b/.test(v)) continue; // 显式关掉是正例
        ctx.push(lineOfCss(ctx, d), 'CLREQ-07',
          `${d.sel}: hanging-punctuation: ${v}，中文行尾不悬挂；删掉这行`);
      }
    },
  },

  // 版心行距取字高五成到一倍：倍数落在 <1.3 或 >2.2 时报，间区不判。
  {
    id: 'CLREQ-12',
    run(ctx) {
      if (!isChinese(ctx, 'CLREQ-12')) return;
      const root = rootFontPx(ctx);
      const ds = cssDecls(ctx, 'line-height').filter((d) => isProseSel(d.sel));
      if (!ds.length) {
        ctx.skip('CLREQ-12', '正文容器没有 line-height 声明，判不出行距');
        return;
      }
      for (const d of ds) {
        const raw = String(ctx.resolveVar(d.value)).trim().toLowerCase();
        // px / rem 的行高要先知道字号才能换算成倍数
        const font = /px$|rem$/.test(raw) ? proseFontPx(ctx, d.sel, root) : null;
        const r = lineRatio(raw, font, root);
        if (r === null) {
          ctx.skip('CLREQ-12', `${d.sel}: line-height: ${d.value} 算不出倍数，跳过`);
          continue;
        }
        if (r > 2.2 + 1e-9) {
          ctx.push(lineOfCss(ctx, d), 'CLREQ-12',
            `${d.sel}: line-height ${round(r)} 倍（${d.value}），超过 2.2，段落发飘`);
        } else if (r < 1.3 - 1e-9) {
          ctx.push(lineOfCss(ctx, d), 'CLREQ-12',
            `${d.sel}: line-height ${round(r)} 倍（${d.value}），低于 1.3，中文易串行`);
        }
      }
    },
  },

  // 中西间距不加在中文标点前后：只认真写在文本里的空格，不认源码缩进。
  {
    id: 'CLREQ-17',
    run(ctx) {
      if (!isChinese(ctx, 'CLREQ-17')) return;
      if (!ctx.isHtml) {
        ctx.skip('CLREQ-17', '不是 HTML，取不到正文文本节点');
        return;
      }
      let hits = 0;
      for (const node of proseNodes(ctx)) {
        const a = RE_CJK_SPACE_PUNCT.exec(node.text);
        const b = RE_PUNCT_SPACE_CJK.exec(node.text);
        const m = a && b ? (a.index <= b.index ? a : b) : (a || b);
        if (!m) continue;
        if (++hits > 4) break; // 同一页最多报 4 处，够定位问题，不刷屏
        const at = node.start + m.index;
        const snippet = node.text
          .slice(Math.max(0, m.index - 2), Math.min(node.text.length, m.index + m[0].length + 2))
          .replace(/\s+/g, ' ').trim();
        ctx.push(ctx.lineAt(at), 'CLREQ-17',
          `正文「${snippet}」汉字与中文标点间插了空格；标点前后不加间距`);
      }
    },
  },

  // 汉字成行时字框紧贴：正文容器被全局加字距（letter-spacing 非 0）就报。
  {
    id: 'CLREQ-21',
    run(ctx) {
      if (!isChinese(ctx, 'CLREQ-21')) return;
      const ds = cssDecls(ctx, 'letter-spacing').filter((d) => isProseSel(d.sel));
      if (!ds.length) {
        ctx.skip('CLREQ-21', '正文容器没有 letter-spacing 声明，无从判断');
        return;
      }
      for (const d of ds) {
        const v = String(ctx.resolveVar(d.value)).trim().toLowerCase();
        if (!v || /^(normal|inherit|unset|initial|revert)$/.test(v)) continue;
        const n = firstNum(v);
        if (n === null) {
          ctx.skip('CLREQ-21', `${d.sel}: letter-spacing 的 ${d.value} 算不出数值，跳过`);
          continue;
        }
        if (Math.abs(n) < 1e-9) continue; // 0 / 0px 等价于 normal
        ctx.push(lineOfCss(ctx, d), 'CLREQ-21',
          `${d.sel}: letter-spacing: ${v}，中文正文被撑开字距；改回 normal`);
      }
    },
  },

  // 拉丁字母与数字交给排版引擎：正文里存着全角 ASCII 就报（全角标点不在范围）。
  // 这条不加中文闸门：全角字符本身就是判据，英文页面里出现「ＡＢＣ」一样是毛病。
  {
    id: 'CLREQ-22',
    run(ctx) {
      if (!ctx.isHtml) {
        ctx.skip('CLREQ-22', '不是 HTML，取不到正文文本节点');
        return;
      }
      let hits = 0;
      for (const node of proseNodes(ctx)) {
        const m = FULLWIDTH_ASCII.exec(node.text);
        if (!m) continue;
        if (++hits > 4) break;
        ctx.push(ctx.lineAt(node.start + m.index), 'CLREQ-22',
          `正文出现全角「${m[0]}」；改半角 ASCII，否则按 v2 搜不到`);
      }
    },
  },

  // 长文段落每行 45–75 字符：宽度 ÷ 字号 >90 才报（远宽于建议区间，留足误报余量）。
  {
    id: 'RU-TY-03',
    run(ctx) {
      const root = rootFontPx(ctx);
      const widths = [];
      for (const prop of ['max-width', 'width', 'max-inline-size', 'inline-size']) {
        for (const d of cssDecls(ctx, prop)) if (isProseSel(d.sel)) widths.push(d);
      }
      if (!widths.length) {
        ctx.skip('RU-TY-03', '正文容器没有 px/em/ch 宽度声明，算不出每行字符数');
        return;
      }
      let judged = 0;
      for (const d of widths) {
        const tag = targetTags(d.sel)[0];
        // 页面上没有这个元素时，它的宽度不该参与判断（body/html 是隐式的，必须放行）
        if (ctx.isHtml) {
          if (tag && tag !== 'body' && tag !== 'html' && !hasEl(ctx, tag)) continue;
          if (!tag) {
            const cls = proseClasses(d.sel)[0];
            if (cls && !hasClass(ctx, cls)) continue; // 类名容器：页面上根本没有这个类，同理
          }
        }
        const v = String(ctx.resolveVar(d.value)).trim().toLowerCase();
        if (!v || /^(auto|none|inherit|initial|unset|revert|max-content|min-content|fit-content)$/.test(v)) continue;
        if (/calc\(|var\(|clamp\(|\bmin\(|\bmax\(/.test(v)) {
          ctx.skip('RU-TY-03', `${d.sel}: ${d.prop}: ${v} 算不出字符数，跳过`);
          continue;
        }
        const n = firstNum(v);
        if (n === null) continue;
        const font = proseFontPx(ctx, d.sel, root);
        let chars = null;
        if (/px$/.test(v)) chars = n / font;
        else if (/rem$/.test(v)) chars = (n * root) / font;
        else if (/em$/.test(v)) chars = n; // em 宽度 ÷ 自身字号 = 字符数
        else if (/ch$/.test(v)) chars = n; // 1ch 按一个字符计
        if (chars === null) {
          ctx.skip('RU-TY-03', `${d.sel}: ${d.prop}: ${v} 算不出字符数，跳过`);
          continue;
        }
        judged++;
        if (chars > 90) {
          ctx.push(lineOfCss(ctx, d), 'RU-TY-03',
            `${d.sel}: ${d.prop} ${v} ÷ ${round(font)}px ≈ ${Math.round(chars)} 字符/行，超过 90；限到 45–75`);
        }
      }
      if (!judged) ctx.skip('RU-TY-03', '正文容器的宽度都不是可换算的字面值，判不出字符数');
    },
  },

  // 行高与字号成反比：大字（≥30px）的行高比 ≥ 小字（≤20px）的行高比就报。
  {
    id: 'RU-TY-04',
    run(ctx) {
      if (!isChinese(ctx, 'RU-TY-04')) return;
      const root = rootFontPx(ctx);
      const lhDecls = cssDecls(ctx, 'line-height');
      const pairs = new Map(); // 选择器 → { font, ratio, decl }
      for (const fs of cssDecls(ctx, 'font-size')) {
        // html/:root 是整套字号的锚，不是「一档文字」；把它算进大小两档会把对比对象认错
        if (targetTags(fs.sel).includes('html') || /:root\b/i.test(fs.sel)) continue;
        const font = fontValuePx(ctx, fs, root);
        if (font === null) continue;
        let ratio = null;
        // (1) 同一规则块里自己声明了行高
        for (const lh of lhDecls) {
          if (lh.sel !== fs.sel) continue;
          const r = lineRatio(String(ctx.resolveVar(lh.value)), font, root);
          if (r !== null) { ratio = r; break; }
        }
        // (2) 同一标签上另有行高声明（如 .hero h1 给 h1 定行高）
        if (ratio === null) {
          const tag = targetTag(fs.sel);
          if (tag) {
            const rs = [...new Set(lhDecls
              .filter((lh) => targetTags(lh.sel).includes(tag))
              .map((lh) => lineRatio(String(ctx.resolveVar(lh.value)), font, root))
              .filter((r) => r !== null))];
            if (rs.length > 1) continue; // 同一标签多处行高，判不了哪处生效
            if (rs.length === 1) ratio = rs[0];
          }
        }
        // (3) 退回继承：正文容器的行高（全站一条 line-height 的典型写法）
        if (ratio === null) {
          const rs = [...new Set(lhDecls
            .filter((lh) => isProseSel(lh.sel))
            .map((lh) => lineRatio(String(ctx.resolveVar(lh.value)), proseFontPx(ctx, lh.sel, root), root))
            .filter((r) => r !== null))];
          if (rs.length !== 1) continue;
          ratio = rs[0];
        }
        pairs.set(fs.sel, { sel: fs.sel, font, ratio, decl: fs });
      }
      const list = [...pairs.values()];
      if (list.length < 2) {
        ctx.skip('RU-TY-04', '能同时取到字号与行高的档位不足 2 个，判不出反比');
        return;
      }
      const big = list.reduce((a, b) => (b.font > a.font ? b : a));
      const small = list.reduce((a, b) => (b.font < a.font ? b : a));
      if (!(big.font >= 30 && small.font <= 20 && big.font >= 1.5 * small.font)) {
        ctx.skip('RU-TY-04', `最大 ${round(big.font)}px / 最小 ${round(small.font)}px 没形成大字与小字两档，不判`);
        return;
      }
      if (big.ratio >= small.ratio - 1e-9) {
        ctx.push(lineOfCss(ctx, big.decl), 'RU-TY-04',
          `${big.sel} ${round(big.font)}px 行高比 ${round(big.ratio)} ≥ ${small.sel} ${round(small.font)}px 的 ${round(small.ratio)}；大字该收紧`);
      }
    },
  },

  // 正文基准 16–18px：p/body 的字号算出来 <15px 才报（13px 的印刷点数是典型体征）。
  {
    id: 'TYPO-04',
    run(ctx) {
      const root = rootFontPx(ctx);
      const pSize = [];
      const bodySize = [];
      for (const d of cssDecls(ctx, 'font-size')) {
        const tags = targetTags(d.sel);
        const px = fontValuePx(ctx, d, root);
        if (px === null) continue;
        if (tags.includes('p') && isGlobalP(d.sel)) pSize.push({ d, px });
        else if (tags.includes('body')) bodySize.push({ d, px });
      }
      // p 有声明且页面上真有 <p> 时，p 才是正文；否则退回 body
      const pUsed = !ctx.isHtml || hasEl(ctx, 'p');
      const useP = pSize.length > 0 && pUsed;
      const target = useP ? pSize : bodySize;
      if (!target.length) {
        ctx.skip('TYPO-04', '没有正文 p/body 的可换算 font-size，判不出基准字号');
        return;
      }
      for (const { d, px } of target) {
        if (px >= 15) continue;
        ctx.push(lineOfCss(ctx, d), 'TYPO-04',
          `${d.sel}: font-size: ${round(px)}px，正文小于 15px；屏幕正文取 16–18px`);
      }
      if (!useP && pSize.length && !pUsed) {
        ctx.skip('TYPO-04', '页面上没有 <p> 元素，p 的字号声明不生效');
      }
    },
  },

  // 基准字号用 em/rem/百分比：html/:root 上写死 px 就报（:root 与 html 是同一个元素）。
  {
    id: 'TYPO-05',
    run(ctx) {
      const ds = cssDecls(ctx, 'font-size').filter((d) => targetTags(d.sel).includes('html') || /:root\b/i.test(d.sel));
      if (!ds.length) {
        ctx.skip('TYPO-05', 'html/:root 没有基准字号的声明，无从判断单位');
        return;
      }
      for (const d of ds) {
        const v = String(ctx.resolveVar(d.value)).trim().toLowerCase();
        if (!/^[\d.]+px$/.test(v)) continue;
        ctx.push(lineOfCss(ctx, d), 'TYPO-05',
          `${d.sel}: font-size: ${v} 写死；改 100%，才跟浏览器字号`);
      }
    },
  },

  // 标题字号从正文的 2–3 倍起：h1 ÷ 正文 <1.8 就报（低于起手值的下限）。
  {
    id: 'TYPO-06',
    run(ctx) {
      if (!ctx.isHtml) {
        ctx.skip('TYPO-06', '不是 HTML，判不出页面上有没有 h1');
        return;
      }
      if (!hasEl(ctx, 'h1')) {
        ctx.skip('TYPO-06', '页面没有 h1，判不出标题与正文的比值');
        return;
      }
      const root = rootFontPx(ctx);
      const h1 = [];
      for (const d of cssDecls(ctx, 'font-size')) {
        if (!targetTags(d.sel).includes('h1')) continue;
        const px = fontValuePx(ctx, d, root);
        if (px !== null) h1.push({ d, px });
      }
      if (!h1.length) {
        ctx.skip('TYPO-06', 'h1 没有可换算的 font-size（px/rem）');
        return;
      }
      const hVals = [...new Set(h1.map((x) => x.px))];
      if (hVals.length > 1) {
        ctx.skip('TYPO-06', `h1 有 ${hVals.length} 处不同字号（${hVals.map(round).join('/')}px），静态判不了哪处生效`);
        return;
      }
      // 正文基准优先取 body，没有 body 再取 p；多处不同值就跳过
      const bodyVals = [...new Set(cssDecls(ctx, 'font-size')
        .filter((d) => targetTags(d.sel).includes('body'))
        .map((d) => fontValuePx(ctx, d, root)).filter((x) => x !== null))];
      const pVals = [...new Set(cssDecls(ctx, 'font-size')
        .filter((d) => targetTags(d.sel).includes('p') && isGlobalP(d.sel))
        .map((d) => fontValuePx(ctx, d, root)).filter((x) => x !== null))];
      let base = null;
      if (bodyVals.length === 1) base = bodyVals[0];
      else if (!bodyVals.length && pVals.length === 1) base = pVals[0];
      if (base === null) {
        ctx.skip('TYPO-06', '正文（body/p）没有唯一可换算的字号，判不出比值');
        return;
      }
      const ratio = hVals[0] / base;
      if (ratio >= 1.8) return;
      ctx.push(lineOfCss(ctx, h1[0].d), 'TYPO-06',
        `h1 ${round(hVals[0])}px ÷ 正文 ${round(base)}px = ${round(ratio)} 倍，低于 1.8`);
    },
  },

  // 同族两三个字重就够：全页 font-weight 的取值超过 4 种才报。
  {
    id: 'TYPO-08',
    run(ctx) {
      const ds = cssDecls(ctx, 'font-weight');
      if (!ds.length) {
        ctx.skip('TYPO-08', '没有任何 font-weight 声明，无从判断');
        return;
      }
      const seen = new Map(); // 归一后的数值 → 第一次出现的声明
      for (const d of ds) {
        const v = String(ctx.resolveVar(d.value)).trim().toLowerCase();
        let n = null;
        if (v === 'normal') n = 400;
        else if (v === 'bold') n = 700;
        else if (/^\d{1,4}$/.test(v)) n = parseInt(v, 10);
        if (n === null) continue; // bolder / lighter / 区间 / var 算不出具体一档
        if (!seen.has(n)) seen.set(n, d);
      }
      const nums = [...seen.keys()].sort((a, b) => a - b);
      if (!nums.length) {
        ctx.skip('TYPO-08', 'font-weight 的取值都算不出具体数值（bolder/lighter 等）');
        return;
      }
      if (nums.length <= 4) return;
      const fifth = seen.get(nums[4]);
      ctx.push(lineOfCss(ctx, fifth), 'TYPO-08',
        `font-weight 共 ${nums.length} 种（${nums.join('/')}），同族留 2–3 档`);
    },
  },

  // 相邻两档字号只差 1–2px：层级分不开（判据取自 ETS-04 的体征原文）。
  {
    id: 'ETS-04',
    run(ctx) {
      const root = rootFontPx(ctx);
      const seen = new Map(); // 归一后的 px → 第一次出现的声明
      for (const d of cssDecls(ctx, 'font-size')) {
        const px = fontValuePx(ctx, d, root);
        if (px === null) continue; // em/%/clamp/算不出的 var 一律不猜
        const k = Math.round(px * 100) / 100;
        if (!seen.has(k)) seen.set(k, d);
      }
      const vals = [...seen.keys()].sort((a, b) => a - b);
      if (vals.length < 2) {
        ctx.skip('ETS-04', '可换算的字号不足两档，判不出相邻档差');
        return;
      }
      for (let i = 1; i < vals.length; i++) {
        const gap = vals[i] - vals[i - 1];
        if (gap < 1 || gap > 2) continue;
        ctx.push(lineOfCss(ctx, seen.get(vals[i])), 'ETS-04',
          `字号 ${round(vals[i - 1])}px 与 ${round(vals[i])}px 只差 ${round(gap)}px，两档层级分不开`);
        return; // 同一页多处同病只报第一处，不刷屏
      }
    },
  },
];
