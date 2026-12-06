/**
 * a11y — a11y 域的 14 条静态检查（APG-02/04、FLUENT-23/37、IDP-02/10/13/29、
 * USWDS-09/10/11、WCAG-11/12/13）。
 *
 * 共同前提：只读源码里写下的标记、属性、内联脚本与 CSS 声明；不看渲染结果与运行期状态。
 * 判据不成立就 ctx.skip()，宁可漏报，也不猜出一个「命中」。
 *
 * 明确不判：
 *   - 要真实布局的（A11Y-02、WCAG-01/02 一类）不在本文件；
 *   - 跨文件/跨页面比较：WCAG-11、WCAG-12 只在同一文件内比，只有一处时跳过；
 *   - 半透明色的对比（FLUENT-23：叠在谁上面才算数，静态算不出）；
 *   - 运行期才写上的 aria-expanded / tabindex（APG-04、IDP-10 只认源码里的现值）。
 */
import { contrast, toRgb, hasAlpha, elementAt } from '../core.mjs';

const ALL = /^[a-zA-Z][\w:-]*$/;

const short = (s, n = 24) => {
  const v = String(s || '').replace(/\s+/g, ' ').trim();
  return v.length > n ? `${v.slice(0, n)}…` : v;
};

// class 词元：空白与 -/_ 都当分隔，避免 class="stage" 命中 tag
function classWords(ctx, attrs) {
  return (ctx.attr(attrs, 'class') || '')
    .split(/\s+/)
    .filter(Boolean)
    .flatMap((t) => t.split(/[-_]/))
    .filter(Boolean)
    .map((t) => t.toLowerCase());
}

function hasClassWord(ctx, attrs, words) {
  const set = new Set(classWords(ctx, attrs));
  return words.some((w) => set.has(w));
}

function isAriaHidden(ctx, attrs) {
  return (ctx.attr(attrs, 'aria-hidden') || '').toLowerCase() === 'true';
}

// 弹窗容器：role="dialog"/aria-modal，或 class 含 modal。
// 但要排掉触发按钮与 body.modal-open 这类「带 modal 字样的非容器」。
function isModalContainer(ctx, el) {
  if (ctx.hasRole(el.attrs, 'dialog') || ctx.hasAttr(el.attrs, 'aria-modal')) return true;
  if (!hasClassWord(ctx, el.attrs, ['modal'])) return false;
  if (['body', 'html', 'a', 'button', 'input', 'select', 'textarea', 'label', 'summary'].includes(el.name)) return false;
  if (ctx.hasAttr(el.attrs, 'aria-controls') || ctx.hasAttr(el.attrs, 'aria-haspopup')) return false;
  const raw = (ctx.attr(el.attrs, 'class') || '').split(/\s+/).filter(Boolean);
  return !(raw.length && raw.every((t) => /^modal-(?:open|toggle|trigger|btn|button|close|dismiss)$/i.test(t)));
}

// 视觉隐藏文本（sr-only 一类）：存在即算给了可访问名
function hiddenText(ctx, inner) {
  for (const m of inner.matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>([\s\S]*?)<\/\1>/g)) {
    const cls = new Set(classWords(ctx, m[2] || ''));
    const style = (ctx.attr(m[2] || '', 'style') || '').toLowerCase();
    const srOnly = ['sr-only', 'visually-hidden', 'screen-reader-text', 'a11y-hidden', 'visuallyhidden']
      .some((w) => cls.has(w));
    const clipped = /(?:clip|clip-path)\s*:/.test(style)
      || (/overflow\s*:\s*hidden/.test(style) && /(?:width|height)\s*:\s*1px/.test(style));
    if (!srOnly && !clipped) continue;
    const t = ctx.txt(m[3]);
    if (t) return t;
  }
  return '';
}

// 取一段声明值里的第一个可解析颜色（跳过 currentColor / transparent / 渐变）
function firstColor(ctx, value) {
  const raw = String(value || '').replace(/!important/gi, '').trim();
  if (!raw) return null;
  if (/^(?:transparent|none|currentcolor|inherit|initial|unset)$/i.test(raw)) return null;
  const whole = ctx.resolveVar(raw);
  const wholeRgb = toRgb(whole);
  if (wholeRgb) return { raw, resolved: whole, rgb: wholeRgb };
  for (const token of raw.split(/\s+/)) {
    const resolved = ctx.resolveVar(token);
    const rgb = toRgb(resolved);
    if (rgb) return { raw: token, resolved, rgb };
  }
  return null;
}

const isCloseText = (s) => /^[×✕✖xX]$/.test(String(s).trim())
  || /^(?:关闭(?:对话框|窗口|弹窗)?|close(?: dialog)?|dismiss)$/i.test(String(s).trim());

export const rules = [
  // APG-02 有模态，却在内联脚本里找不到 Escape 处理。
  // 原生 <dialog> 自带 Esc（cancel 事件），不算违规。
  {
    id: 'APG-02',
    run(ctx) {
      if (!ctx.isHtml) return;
      const modals = [...ctx.els(ALL)].filter((el) => isModalContainer(ctx, el));
      if (!modals.length) {
        ctx.skip('APG-02', '页面没有 role="dialog"/aria-modal/class 含 modal 的模态，不判');
        return;
      }
      const custom = modals.filter((el) => el.name !== 'dialog');
      if (!custom.length) {
        ctx.skip('APG-02', '模态用的是原生 <dialog>，Esc 由浏览器自带，脚本里看不到');
        return;
      }
      const handlers = [...ctx.masked.matchAll(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*')/gi)].map((m) => m[0]).join(' ');
      const code = `${ctx.script}\n${handlers}`;
      if (/\bEscape\b|["']Esc["']|keyCode\s*===?\s*27/.test(code)) return;
      const el = custom[0];
      const marker = ctx.hasRole(el.attrs, 'dialog')
        ? 'role="dialog"'
        : (ctx.hasAttr(el.attrs, 'aria-modal') ? 'aria-modal' : 'class="modal"');
      ctx.push(ctx.lineAt(el.index), 'APG-02', `${marker} 的模态没有 Escape 键处理：键盘用户按 Esc 关不掉`);
    },
  },

  // APG-04 触发器有 aria-controls/aria-haspopup，却完全没有 aria-expanded。
  // 原生 select/details 自带展开语义；role="tab" 用 aria-selected 而不是 aria-expanded。
  {
    id: 'APG-04',
    run(ctx) {
      if (!ctx.isHtml) return;
      let candidates = 0;
      for (const el of ctx.els(ALL)) {
        const a = el.attrs;
        const hasControls = ctx.hasAttr(a, 'aria-controls');
        const hasPopup = ctx.hasAttr(a, 'aria-haspopup');
        if (!hasControls && !hasPopup) continue;
        if (hasPopup && !hasControls && /^false$/i.test(ctx.attr(a, 'aria-haspopup') || '')) continue;
        // aria-haspopup="dialog" 没有「展开/收起」两态：APG 的 button-dialog 模式不要求 aria-expanded。
        // 把它算进来会在真实页面上大面积误报（一个按 dialog 打开的按钮被判成「不知道展开没有」）。
        if (/^dialog$/i.test(ctx.attr(a, 'aria-haspopup') || '')) continue;
        if (ctx.hasRole(a, 'tab') || ['select', 'details', 'summary'].includes(el.name)) continue;
        candidates++;
        if (ctx.hasAttr(a, 'aria-expanded')) continue;
        const which = hasControls
          ? `aria-controls="${short(ctx.attr(a, 'aria-controls'), 16)}"`
          : `aria-haspopup="${ctx.attr(a, 'aria-haspopup')}"`;
        ctx.push(ctx.lineAt(el.index), 'APG-04', `${which} 的 <${el.name}> 没有 aria-expanded：读屏不知道展开没有`);
      }
      if (!candidates) ctx.skip('APG-04', '页面没有 aria-controls/aria-haspopup 触发器，不判');
    },
  },

  // FLUENT-23 同一规则块里 border-color 与 background 的对比 <3:1（非文本）。
  // 半透明色不判：真实观感取决于它叠在谁上面。
  {
    id: 'FLUENT-23',
    run(ctx) {
      const borderDecls = ctx.decl('border-color');
      if (!borderDecls.length) {
        ctx.skip('FLUENT-23', '没有 border-color 声明，不判');
        return;
      }
      let both = 0;
      let evaluated = 0;
      const seen = new Set();
      for (const d of borderDecls) {
        const bgM = d.body.match(/(?:^|[;\s])background(?:-color)?\s*:\s*([^;}]+)/i);
        if (!bgM) continue;
        both++;
        if (seen.has(d.index)) continue;
        seen.add(d.index);
        const border = firstColor(ctx, d.value);
        const bg = firstColor(ctx, bgM[1]);
        if (!border || !bg) continue;
        if (hasAlpha(border.resolved) || hasAlpha(bg.resolved)) continue;
        evaluated++;
        const r = contrast(border.rgb, bg.rgb);
        // 描边与填充同色 = 实心控件：边界由填充承担，描边不是它的边界。
        // WCAG 1.4.11 判的是「这个控件的边界与周围背景」的对比，不是「描边与自己的填充」。
        if (Math.abs(r - 1) < 0.06) continue;
        if (r < 3) {
          ctx.push(ctx.lineOf(String(d.sel).split(',')[0].trim()) || 0, 'FLUENT-23',
            `${short(d.sel, 18)}：${short(border.raw, 12)} 描边压 ${short(bg.raw, 12)} 只有 ${r.toFixed(2)}:1，低于非文本 3:1`);
        }
      }
      if (!both) ctx.skip('FLUENT-23', '没有同时声明 border-color 与 background 的规则块，不判');
      else if (!evaluated) ctx.skip('FLUENT-23', 'border-color/background 不是可解析的不透明色值（或用了半透明），不判');
    },
  },

  // FLUENT-37 徽章容器里只有图标或只有数字，没有 aria-label/aria-labelledby/title/视觉隐藏文本。
  // 被外层带名字的控件包着、或自己 aria-hidden 的徽章不判。
  {
    id: 'FLUENT-37',
    run(ctx) {
      if (!ctx.isHtml) return;
      const all = [...ctx.els(ALL)];
      const namedContainers = all.filter((el) => (ctx.attr(el.attrs, 'aria-label') || '').trim()
        || ctx.hasAttr(el.attrs, 'aria-labelledby')
        || (ctx.attr(el.attrs, 'title') || '').trim());
      const hiddenContainers = all.filter((el) => isAriaHidden(ctx, el.attrs));
      const badges = all.filter((el) => hasClassWord(ctx, el.attrs, ['badge', 'pill', 'dot', 'tag']));
      if (!badges.length) {
        ctx.skip('FLUENT-37', '页面没有 class 含 badge/pill/dot/tag 的徽章容器，不判');
        return;
      }
      let judged = 0;
      for (const el of badges) {
        if (isAriaHidden(ctx, el.attrs)) continue;
        if (hiddenContainers.some((h) => h.index < el.index && h.innerEnd > el.innerEnd)) continue;
        const inner = ctx.masked.slice(el.innerStart, el.innerEnd);
        const text = ctx.txt(inner);
        const graphic = /<(?:svg|img)\b/i.test(inner);
        const numberOnly = /^[\d\s+.,%]+$/.test(text) && /\d/.test(text);
        const iconOnly = graphic && !text;
        if (!numberOnly && !iconOnly) continue;
        judged++;
        const named = (ctx.hasAttr(el.attrs, 'aria-label') && (ctx.attr(el.attrs, 'aria-label') || '').trim())
          || ctx.hasAttr(el.attrs, 'aria-labelledby')
          || (ctx.attr(el.attrs, 'title') || '').trim()
          || hiddenText(ctx, inner)
          || /<img\b[^>]*\balt\s*=\s*["'][^"']+["']/i.test(inner)
          || /<title\b[^>]*>\s*[^<\s]/i.test(inner);
        if (named) continue;
        if (namedContainers.some((n) => n.index < el.index && n.innerEnd > el.innerEnd)) continue;
        const word = classWords(ctx, el.attrs).find((w) => ['badge', 'pill', 'dot', 'tag'].includes(w)) || 'badge';
        const what = numberOnly ? `数字「${short(text, 8)}」` : '一个图标';
        ctx.push(ctx.lineAt(el.index), 'FLUENT-37',
          `class 含 ${word} 的徽章只有${what}、没有 aria-label：读屏念不出它是什么`);
      }
      if (!judged) ctx.skip('FLUENT-37', '徽章容器里没有「只有图标或只有数字」的，不判');
    },
  },

  // IDP-02 tabindex 写成正整数（1..n）——显式排序打乱 Tab 顺序。
  {
    id: 'IDP-02',
    run(ctx) {
      if (!ctx.isHtml) return;
      let reported = 0;
      for (const el of ctx.els(ALL)) {
        const ti = ctx.attr(el.attrs, 'tabindex');
        if (ti === null) continue;
        const v = String(ti).trim();
        if (!/^\d+$/.test(v) || Number(v) <= 0) continue;
        reported++;
        ctx.push(ctx.lineAt(el.index), 'IDP-02', `<${el.name} tabindex="${v}"> 用正整数排序：Tab 顺序不再跟源码走`);
      }
      if (!reported) ctx.skip('IDP-02', '没有正整数 tabindex，不判');
    },
  },

  // IDP-10 role="tablist" 里 ≥2 个 tab，却没有任何一个写 tabindex="-1"。
  {
    id: 'IDP-10',
    run(ctx) {
      if (!ctx.isHtml) return;
      let judged = 0;
      for (const list of ctx.roles('tablist')) {
        const inner = ctx.masked.slice(list.innerStart, list.innerEnd);
        const tabs = [...inner.matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>/g)]
          .filter((m) => ctx.hasRole(m[2] || '', 'tab'));
        if (tabs.length < 2) continue;
        judged++;
        const anyMinus = tabs.some((m) => /tabindex\s*=\s*["']?-1["']?/i.test(m[2] || ''));
        if (anyMinus) continue;
        ctx.push(ctx.lineAt(list.index), 'IDP-10',
          `tablist 里 ${tabs.length} 个 tab 都没写 tabindex="-1"：按 Tab 要连按 ${tabs.length} 次才出得去`);
      }
      if (!judged) ctx.skip('IDP-10', '页面没有含 ≥2 个 tab 的 role="tablist"，不判');
    },
  },

  // IDP-13 <nav> 里没有 ul/ol（role="list" 也算成组），而链接 ≥2。
  {
    id: 'IDP-13',
    run(ctx) {
      if (!ctx.isHtml) return;
      const navs = [...ctx.els('nav')];
      if (!navs.length) {
        ctx.skip('IDP-13', '页面没有 <nav>，不判');
        return;
      }
      let judged = 0;
      for (const nav of navs) {
        const inner = ctx.masked.slice(nav.innerStart, nav.innerEnd);
        const links = [...inner.matchAll(/<a\b([^>]*)>/gi)].filter((m) => /\bhref\s*=/i.test(m[1]));
        if (links.length < 2) continue;
        judged++;
        if (/<ul\b|<ol\b/i.test(inner)) continue;
        if (/\brole\s*=\s*["']list["']/i.test(inner)) continue; // ARIA 列表同样把链接成组
        ctx.push(ctx.lineAt(nav.index), 'IDP-13', `<nav> 里 ${links.length} 个链接裸露、没有 ul/ol：读屏听不出它们是一组导航`);
      }
      if (!judged) ctx.skip('IDP-13', 'nav 里的链接不足 2 个，不判');
    },
  },

  // IDP-29 正文（p/li/td 后代或 .prose）里的 a 去了下划线，又没有别的区分手段。
  // 只要页面上还有一条样式给这类链接加了下划线/边框/字重，就跳过——静态判不出哪条生效。
  {
    id: 'IDP-29',
    run(ctx) {
      if (!ctx.isHtml) return;
      const navRanges = [...ctx.els('nav')].map((n) => [n.innerStart, n.innerEnd]);
      const inNav = (i) => navRanges.some(([s, e]) => i > s && i < e);
      const containers = [...ctx.els(/^(?:p|li|td)$/)];
      for (const el of ctx.els(ALL)) if (hasClassWord(ctx, el.attrs, ['prose'])) containers.push(el);
      const linkInBody = (i) => containers.some((c) => i > c.innerStart && i < c.innerEnd) && !inNav(i);
      const bodyLinks = [...ctx.els('a')].filter((a) => ctx.hasAttr(a.attrs, 'href') && linkInBody(a.index));
      if (!bodyLinks.length) {
        ctx.skip('IDP-29', '正文（p/li/td/.prose）里没有链接，不判');
        return;
      }

      const linkSel = (sel) => String(sel).split(',').some((part) => {
        const s = part.trim();
        if (!s) return false;
        if (!/(?:^|[\s>+~])a(?=$|[\s.:#\[>+~])/.test(s)) return false;
        if (/(?:^|[\s>+~])(?:nav|header|footer)(?=$|[\s.:#\[>+~])/.test(s)) return false;
        return /(?:^|[\s>+~])(?:p|li|td)(?=$|[\s.:#\[>+~])/.test(s)
          || /\.prose\b/.test(s)
          || /^a(?=$|[\s.:#\[>+~])/.test(s);
      });

      const DISTINCT = /border-bottom\s*:\s*(?!\s*(?:0|none)\b)|(?:^|[;\s])border\s*:\s*(?!\s*(?:0|none)\b)|font-weight\s*:\s*(?!\s*(?:normal|400)\b)|text-decoration[^;}]*\bunderline|background(?:-color)?\s*:\s*(?!\s*(?:transparent|none)\b)|box-shadow\s*:\s*(?!\s*none\b)/i;
      if (ctx.blocks.some((b) => linkSel(b.sel) && DISTINCT.test(b.body))) {
        ctx.skip('IDP-29', '已有规则给正文链接加了下划线/边框/字重等非颜色区分，静态判不出哪条生效，跳过');
        return;
      }

      let hits = 0;
      const seen = new Set();
      for (const d of ctx.decl('text-decoration')) {
        if (!/none/i.test(d.value) || !linkSel(d.sel) || seen.has(d.index)) continue;
        seen.add(d.index);
        hits++;
        ctx.push(ctx.lineOf(String(d.sel).split(',')[0].trim()) || 0, 'IDP-29',
          `${short(d.sel, 18)} 写了 text-decoration:none，又没有下划线/边框/字重：正文链接只剩颜色可辨`);
      }
      for (const a of bodyLinks) {
        const style = ctx.attr(a.attrs, 'style') || '';
        if (!/text-decoration\s*:\s*none/i.test(style) || DISTINCT.test(style)) continue;
        hits++;
        ctx.push(ctx.lineAt(a.index), 'IDP-29', '正文里的 <a style="text-decoration:none"> 没有别的区分手段：链接只剩颜色可辨');
        break;
      }
      if (!hits) ctx.skip('IDP-29', '正文链接没有被设成 text-decoration:none，不判');
    },
  },

  // USWDS-09 内联脚本在 input/keyup 处理里、按值长度满后调用 focus()。
  {
    id: 'USWDS-09',
    run(ctx) {
      if (!ctx.isHtml) return;
      if (!ctx.script) {
        ctx.skip('USWDS-09', '没有内联脚本，无从判断是否自动跳格');
        return;
      }
      const hits = [];
      for (const m of ctx.script.matchAll(/\.focus\s*\(/g)) {
        const i = m.index;
        const before = ctx.script.slice(Math.max(0, i - 600), i);
        if (!/addEventListener\s*\(\s*['"](?:input|keyup)['"]/i.test(before)) continue;
        if (!/maxlength|\.length\s*(?:===?|!==?|>=?|<=?)/i.test(before)) continue;
        hits.push(i);
      }
      if (!hits.length) {
        ctx.skip('USWDS-09', '脚本里没有在 input/keyup 处理里按长度调用 focus()，不判');
        return;
      }
      ctx.push(ctx.lineOf('.focus(') || 0, 'USWDS-09',
        'input 监听里按 value.length 调用 .focus()：焦点被替用户挪到下一格，改错要先反向 Tab');
    },
  },

  // USWDS-10 input/select/textarea 用 disabled 而不是 readonly。
  // 提交/按钮类 input 与 hidden 不算「不能改的值」，跳过。
  {
    id: 'USWDS-10',
    run(ctx) {
      if (!ctx.isHtml) return;
      const skipTypes = new Set(['hidden', 'submit', 'button', 'reset', 'image']);
      let reported = 0;
      for (const el of ctx.els(/^(?:input|select|textarea)$/)) {
        if (!ctx.hasAttr(el.attrs, 'disabled')) continue;
        if (el.name === 'input' && skipTypes.has((ctx.attr(el.attrs, 'type') || 'text').toLowerCase())) continue;
        reported++;
        const name = ctx.attr(el.attrs, 'name') || ctx.attr(el.attrs, 'id');
        const which = name ? `<${el.name} ${ctx.hasAttr(el.attrs, 'name') ? 'name' : 'id'}="${short(name, 16)}">` : `<${el.name}>`;
        ctx.push(ctx.lineAt(el.index), 'USWDS-10', `${which} 用禁用代替只读：Tab 跳不过去，读屏也不说为什么不能改`);
      }
      if (!reported) ctx.skip('USWDS-10', '没有带 disabled 的 input/select/textarea，不判');
    },
  },

  // USWDS-11 弹窗子树里第一个可聚焦元素是关闭按钮（×/关闭/Close）。
  {
    id: 'USWDS-11',
    run(ctx) {
      if (!ctx.isHtml) return;
      const all = [...ctx.els(ALL)];
      const cands = all.filter((el) => isModalContainer(ctx, el));
      if (!cands.length) {
        ctx.skip('USWDS-11', '页面没有 role="dialog"/.modal 弹窗，不判');
        return;
      }
      // 只留最内层容器：role="dialog" 常包在 .modal 遮罩里，别报两遍
      const roots = cands.filter((c) => !cands.some((o) => o.index > c.index && o.index < c.innerEnd));
      const focusables = ctx.focusables();
      let judged = 0;
      for (const root of roots) {
        const fs = focusables.filter((f) => f.index > root.innerStart && f.index < root.innerEnd);
        if (!fs.length) continue;
        judged++;
        const first = fs[0];
        const label = (ctx.attr(first.attrs, 'aria-label') || ctx.attr(first.attrs, 'title') || '').trim();
        let close = isCloseText(label);
        if (!close) {
          const el = elementAt(ctx.masked, first.index);
          if (el) close = isCloseText(ctx.txt(ctx.masked.slice(el.innerStart, el.innerEnd)));
        }
        if (!close) continue;
        const marker = ctx.hasRole(root.attrs, 'dialog') ? 'role="dialog"' : 'class="modal"';
        ctx.push(ctx.lineAt(root.index), 'USWDS-11',
          `${marker} 的第一个可聚焦元素是关闭按钮：读屏先念「关闭」，标题要再跳一次`);
      }
      if (!judged) ctx.skip('USWDS-11', '弹窗里没有可聚焦元素，不判');
    },
  },

  // WCAG-11 同一文件里两个 nav 的链接文本序列：≥2 项相同、相对顺序却不同。
  // 只有一处 nav、或共同链接不足 2 项就跳过（跨文件比较不在本轮）。
  {
    id: 'WCAG-11',
    run(ctx) {
      if (!ctx.isHtml) return;
      const navs = [...ctx.els('nav')];
      if (navs.length < 2) {
        ctx.skip('WCAG-11', '同一文件里只有 1 个 <nav>，无从比较');
        return;
      }
      const textsOf = (nav) => [...ctx.masked.slice(nav.innerStart, nav.innerEnd)
        .matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)]
        .filter((m) => /\bhref\s*=/i.test(m[1]))
        .map((m) => (ctx.txt(m[2]) || ctx.attr(m[1], 'aria-label') || '').trim())
        .filter(Boolean);

      let compared = 0;
      let done = false;
      for (let i = 0; i < navs.length && !done; i++) {
        const a = textsOf(navs[i]);
        for (let j = i + 1; j < navs.length && !done; j++) {
          const b = textsOf(navs[j]);
          const common = [...new Set(a.filter((t) => b.includes(t)))];
          if (common.length < 2) continue;
          compared++;
          for (let x = 0; x < common.length && !done; x++) {
            for (let y = x + 1; y < common.length && !done; y++) {
              const ax = a.indexOf(common[x]);
              const ay = a.indexOf(common[y]);
              const bx = b.indexOf(common[x]);
              const by = b.indexOf(common[y]);
              if ((ax - ay) * (bx - by) >= 0) continue;
              ctx.push(ctx.lineAt(navs[j].index), 'WCAG-11',
                `两个 <nav> 里「${short(common[x], 10)}」「${short(common[y], 10)}」的先后相反：读屏用户每次都要重建地图`);
              done = true;
            }
          }
        }
      }
      if (!done && !compared) ctx.skip('WCAG-11', '同一文件里两个 <nav> 的共同链接文本不足 2 项，不判');
    },
  },

  // WCAG-12 同一文件里同类控件命名不一致：搜索框 Search vs Find，或同名动作按钮两套可访问名。
  // 「功能相同」只在同一文件里用 name/id/value 这类可判线索比，跨页面比较不在本轮。
  {
    id: 'WCAG-12',
    run(ctx) {
      if (!ctx.isHtml) return;

      // 搜索框：type="search"，或 name/id/placeholder/aria-label/class 带 search/find 信号
      const searchCtrls = [];
      for (const el of ctx.els('input')) {
        const a = el.attrs;
        const type = (ctx.attr(a, 'type') || '').toLowerCase();
        const signal = [ctx.attr(a, 'name'), ctx.attr(a, 'id'), ctx.attr(a, 'placeholder'),
          ctx.attr(a, 'aria-label'), ctx.attr(a, 'class')].filter(Boolean).join(' ');
        if (type !== 'search' && !/(?:search|find|query|搜索|查找|检索)/i.test(signal)) continue;
        const label = (ctx.attr(a, 'aria-label') || ctx.attr(a, 'title') || ctx.attr(a, 'placeholder')
          || ctx.attr(a, 'name') || ctx.attr(a, 'id') || '').trim();
        if (label) searchCtrls.push({ el, label });
      }
      const fam = (s) => ({ search: /search|搜索/i.test(s), find: /find|查找|检索/i.test(s) });
      let searchHit = null;
      for (let i = 0; i < searchCtrls.length && !searchHit; i++) {
        for (let j = i + 1; j < searchCtrls.length && !searchHit; j++) {
          const A = fam(searchCtrls[i].label);
          const B = fam(searchCtrls[j].label);
          if ((A.search && !A.find && B.find && !B.search)
            || (A.find && !A.search && B.search && !B.find)) {
            searchHit = { a: searchCtrls[i], b: searchCtrls[j] };
          }
        }
      }

      // 同名动作按钮：name/value/data-action/formaction 拼成动作键，键相同却有两套可访问名
      const groups = new Map();
      const addButton = (attrs, name, index) => {
        const label = String(name || '').replace(/\s+/g, ' ').trim();
        if (!label) return;
        const key = ['name', 'value', 'data-action', 'formaction']
          .map((k) => (ctx.attr(attrs, k) || '').trim()).filter(Boolean).join('|');
        if (!key) return;
        const list = groups.get(key) || [];
        list.push({ label, index });
        groups.set(key, list);
      };
      for (const el of ctx.els('button')) {
        addButton(el.attrs,
          ctx.attr(el.attrs, 'aria-label') || ctx.attr(el.attrs, 'title')
            || ctx.txt(ctx.masked.slice(el.innerStart, el.innerEnd)),
          el.index);
      }
      for (const el of ctx.els('input')) {
        const type = (ctx.attr(el.attrs, 'type') || '').toLowerCase();
        if (type !== 'submit' && type !== 'button') continue;
        // input 的 value 是可见名字、不是动作键，键里去掉
        const keyAttrs = el.attrs.replace(/\bvalue\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i, ' ');
        addButton(keyAttrs,
          ctx.attr(el.attrs, 'aria-label') || ctx.attr(el.attrs, 'title') || ctx.attr(el.attrs, 'value'),
          el.index);
      }
      let actionHit = null;
      for (const list of groups.values()) {
        const names = [...new Set(list.map((x) => x.label))];
        if (names.length < 2) continue;
        actionHit = { names, line: ctx.lineAt(list[1].index) };
        break;
      }

      if (searchHit) {
        ctx.push(ctx.lineAt(searchHit.b.el.index), 'WCAG-12',
          `搜索框一个叫「${short(searchHit.a.label, 16)}」一个叫「${short(searchHit.b.label, 16)}」：同一功能两套名字`);
        return;
      }
      if (actionHit) {
        ctx.push(actionHit.line, 'WCAG-12',
          `同名动作的按钮可访问名不一致：「${short(actionHit.names[0], 14)}」/「${short(actionHit.names[1], 14)}」：同一动作两个名字`);
        return;
      }
      const comparable = searchCtrls.length >= 2
        || [...groups.values()].some((list) => list.length >= 2);
      if (!comparable) ctx.skip('WCAG-12', '同一文件里没有两个可对比的搜索框或同名动作按钮，不判');
    },
  },

  // WCAG-13 toast/notice/snackbar/status/success 块，或「加入购物车成功」这类短提示，
  // 却没有 role="status"/role="alert"/aria-live（自己或外层都没有）。
  {
    id: 'WCAG-13',
    run(ctx) {
      if (!ctx.isHtml) return;
      const all = [...ctx.els(ALL)];
      const isLive = (attrs) => {
        if (ctx.hasRole(attrs, 'status') || ctx.hasRole(attrs, 'alert') || ctx.hasRole(attrs, 'log')) return true;
        if (!ctx.hasAttr(attrs, 'aria-live')) return false;
        return (ctx.attr(attrs, 'aria-live') || '').toLowerCase() !== 'off';
      };
      const liveRanges = all.filter((el) => isLive(el.attrs) || el.name === 'output');
      const hiddenRanges = all.filter((el) => isAriaHidden(ctx, el.attrs));
      const STRONG = ['toast', 'snackbar', 'success'];
      const WEAK = ['notice', 'status'];
      // 静态说明文字里也会出现「已保存」，靠 class 排掉 helper/hint 这类非状态容器
      const NOT_STATUS = ['helper', 'hint', 'help', 'description', 'desc', 'note', 'caption', 'subtitle', 'legend', 'instruction'];
      const MSG = /(?:加入购物车成功|已加入购物车|保存成功|提交成功|发送成功|操作成功|更新成功|删除成功|已保存|已提交|已发送|登录成功|上传成功)/;

      const cands = [];
      for (const el of all) {
        if (['body', 'html', 'script', 'style', 'head', 'title'].includes(el.name)) continue;
        const words = classWords(ctx, el.attrs);
        const strong = words.some((w) => STRONG.includes(w));
        const weak = words.some((w) => WEAK.includes(w));
        const text = ctx.txt(ctx.masked.slice(el.innerStart, el.innerEnd));
        const textHit = !strong && !weak && ['div', 'span', 'p'].includes(el.name)
          && !!text && text.length <= 40 && MSG.test(text)
          && !words.some((w) => NOT_STATUS.includes(w));
        if (!strong && !weak && !textHit) continue;
        if (!strong && (!text || text.length > 120)) continue; // 泛化的 status/notice 容器要有具体短文本
        cands.push({ el, text });
      }
      if (!cands.length) {
        ctx.skip('WCAG-13', '页面没有 toast/notice/snackbar/status/success 状态块，不判');
        return;
      }
      // 只查最外层候选，避免一个 toast 套一个容器报两遍
      const roots = cands.filter(({ el }) => !cands.some((o) => o.el.index < el.index && o.el.innerEnd > el.innerEnd));
      for (const { el, text } of roots) {
        if (el.name === 'output' || isLive(el.attrs)) continue;
        if (hiddenRanges.some((h) => h.index < el.index && h.innerEnd > el.innerEnd)) continue;
        if (liveRanges.some((r) => r.index < el.index && r.innerEnd > el.innerEnd)) continue;
        const word = classWords(ctx, el.attrs).find((w) => STRONG.includes(w) || WEAK.includes(w));
        const said = text ? `「${short(text, 10)}」` : '';
        const where = word ? `class 含 ${word} 的${said}` : `${said}这类状态提示`;
        ctx.push(ctx.lineAt(el.index), 'WCAG-13', `${where}没有 role="status"/aria-live：读屏沉默`);
      }
    },
  },
];
