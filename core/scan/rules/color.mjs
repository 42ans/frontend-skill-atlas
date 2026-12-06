// color — 颜色域里能静态判的 4 条（ICON-15 / RU-CL-01 / RU-CL-02 / RU-CL-09）。
//
// 共同前提：这 4 条在 atlas 里都是 stance: suggestion，所以措辞一律是「建议…」：
// 命中只表示有一处更省事、更稳的写法，不等于写错了。
// 明确不判：跨选择器继承出来的最终颜色、半透明色叠在谁身上、设计上该不该用这个色相；
// 灰阶挡数与色值数量只数源码里写得出来的字面量，运行期由 JS 生成的不算。
import { toRgb } from '../core.mjs';

const COLOR_LIT = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)|\b(?:light|dark)?gr[ae]y\b|\bsilver\b/gi;

// 浅灰：三通道接近相等，且整体足够浅（深灰描边是另一回事，不在这条范围内）
function isLightGray(v) {
  const t = String(v).trim();
  if (/^(?:lightgray|lightgrey|gray|grey|silver)$/i.test(t)) return true;
  const rgb = toRgb(t);
  if (!rgb) return false;
  const [r, g, b] = rgb;
  if (Math.max(r, g, b) - Math.min(r, g, b) > 12) return false; // 带色相的浅色不是灰
  const mean = (r + g + b) / 3;
  return mean >= 0xa8 && mean <= 0xf2; // 低于 #a8 是深灰，高于 #f2 基本是白
}

// 同样接近灰（宽一点：Tailwind 的 gray-200 #e5e7eb 也算法）
const isGrayish = (rgb) => Math.max(...rgb) - Math.min(...rgb) <= 8;

// 白 + 半透明：把 rgba(255,255,255,.15) 这种「叠亮」认出来
function whiteAlpha(v) {
  const s = String(v);
  const m = s.match(/rgba?\(\s*255[\s,]+255[\s,]+255\s*[,/]\s*([\d.]+)(%?)\s*\)/i)
    || s.match(/hsla?\(\s*0(?:deg)?[\s,]+0%[\s,]+100%\s*[,/]\s*([\d.]+)(%?)\s*\)/i);
  if (!m) return null;
  const a = parseFloat(m[1]) / (m[2] === '%' ? 100 : 1);
  return a > 0 && a < 1 ? { alpha: a, raw: m[0] } : null;
}

// 规则块里的选择器/色值在文件中的真实行号（block.index 是 cssText 里的偏移，回不到文件）
const lineFor = (ctx, ...needles) => {
  for (const n of needles) {
    if (!n) continue;
    const l = ctx.lineOf(n);
    if (l) return l;
  }
  return 1;
};

export const rules = [
  {
    id: 'ICON-15',
    run(ctx) {
      const hits = [];
      for (const b of ctx.blocks) {
        if (!/icon|logo|avatar|favicon/i.test(b.sel)) continue;
        let found = null;
        for (const d of b.body.matchAll(/\b(border(?:-(?:top|right|bottom|left|color))?|outline|stroke)\s*:\s*([^;}]+)/gi)) {
          for (const lit of d[2].match(COLOR_LIT) || []) {
            if (isLightGray(lit)) { found = lit; break; }
          }
          if (found) break;
        }
        if (found) hits.push({ sel: b.sel, raw: found });
      }
      if (!hits.length) return; // 图标没有浅灰描边，这条不成立
      for (const h of hits.slice(0, 3)) {
        ctx.push(lineFor(ctx, h.sel, h.raw), 'ICON-15',
          `建议 ${h.sel} 的描边 ${h.raw} 改成 rgba(0,0,0,.2)：固定浅灰换到底色上会突兀`);
      }
    },
  },
  {
    id: 'RU-CL-01',
    run(ctx) {
      const colors = ctx.palette();
      if (colors.length < 6) return ctx.skip('RU-CL-01', '色值字面量不足 6 个，样本太小，不判');
      if (/hsla?\s*\(/i.test(ctx.cssText)) return; // 已经在用 HSL，这条不成立
      ctx.push(lineFor(ctx, colors[0].raw), 'RU-CL-01',
        `全页 ${colors.length} 个色值字面量都是 hex/rgb，建议改用 hsl()，按明度调更直观`);
    },
  },
  {
    id: 'RU-CL-02',
    run(ctx) {
      const vars = [];
      for (const m of ctx.cssText.matchAll(/:root\s*\{([\s\S]*?)\}/g)) {
        for (const d of m[1].matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g)) {
          const value = ctx.resolveVar(d[2].trim());
          const rgb = toRgb(value);
          if (rgb) vars.push({ name: d[1], rgb });
        }
      }
      if (vars.length < 3) return ctx.skip('RU-CL-02', '页面没声明色板（:root 里颜色变量不足 3 个），无从判断灰阶');
      const grays = new Set(vars.filter((v) => isGrayish(v.rgb)).map((v) => v.rgb.join(',')));
      if (grays.size >= 4) return; // 灰阶够用，这条不成立
      ctx.push(lineFor(ctx, ':root'), 'RU-CL-02',
        `:root 有 ${vars.length} 个颜色变量，灰阶只有 ${grays.size} 档；建议补到 8–10 档，弱化层级才分得开`);
    },
  },
  {
    id: 'RU-CL-09',
    run(ctx) {
      // 只判「底色是有色的、交互态又往上盖一层半透明白」这一种：那才是拿白当亮一档用。
      // 基态底色取自同名选择器（去掉 :hover/:active）；找不到实色底色就 skip，不猜。
      const solidBase = (sel) => {
        const base = sel.replace(/:hover|:active/gi, '').trim();
        if (!base) return null;
        let seen = null;
        for (const b2 of ctx.blocks) {
          if (b2.sel.trim() !== base) continue;
          const m = b2.body.match(/(?:^|[;\s])background(?:-color)?\s*:\s*([^;}]+)/);
          if (!m) continue;
          const rgb = toRgb(ctx.resolveVar(m[1].trim()));
          if (!rgb) continue;
          if ((rgb[0] + rgb[1] + rgb[2]) / 3 >= 248) continue; // 白底上叠白不算变亮
          seen = rgb;
          break;
        }
        return seen;
      };
      const hits = [];
      for (const b of ctx.blocks) {
        if (!/:hover|:active/i.test(b.sel)) continue;
        let wa = null;
        for (const d of b.body.matchAll(/(background(?:-color|-image)?)\s*:\s*([^;}]+)/gi)) {
          const m = whiteAlpha(d[2]);
          if (m) { wa = m; break; }
        }
        if (!wa) continue; // 交互态没在背景上叠白，这条不成立
        // 浮层伪元素上的半透明白常用来压暗/遮罩，静态分不出它是不是「叠亮」，不判
        if (/::?(?:before|after)\b/i.test(b.sel)) {
          ctx.skip('RU-CL-09', `${b.sel} 是浮层伪元素，半透明白可能用于遮罩，静态判不了`);
          continue;
        }
        if (!solidBase(b.sel)) {
          ctx.skip('RU-CL-09', `${b.sel} 的同名基态没有实色底色，这层白是在叠亮还是铺一层表面，静态判不了`);
          continue;
        }
        hits.push({ sel: b.sel, raw: wa.raw });
      }
      if (!hits.length) return; // 交互态没有叠半透明白，这条不成立
      for (const h of hits.slice(0, 3)) {
        ctx.push(lineFor(ctx, h.sel, h.raw), 'RU-CL-09',
          `建议 ${h.sel} 别用 ${h.raw} 叠亮，改从色阶里挑亮一档的同色`);
      }
    },
  },
];
