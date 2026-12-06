// motion — MOTION-09。
//
// 共同前提：只判 transition / animation 的**简写**声明（属性名精确为 transition、animation），
// 不判 transition-timing-function / animation-timing-function 这些长写属性，
// 也不判 keyframes 内部逐帧的缓动。
//
// 明确不判：
//   - 简写里没有时长（如 `transition: none`）——没有动效可谈；
//   - 整个值是一个 CSS 变量且上下文解析不出来（`transition: var(--t)`）——不猜变量里有什么；
//   - 长写属性组合（transition-property + transition-duration + transition-timing-function）——
//     它们本来就该分开读，本条只管简写有没有把缓动写丢；
//   - 缓动效果好不好、曲线选得对不对，那要看渲染与意图。

const SHORTHANDS = ['transition', 'animation'];

// 逗号分隔的多个过渡/动画，括号内的逗号（cubic-bezier / steps）不拆
function splitTop(value) {
  const out = [];
  let cur = '';
  let depth = 0;
  for (const ch of value) {
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out.map((s) => s.trim()).filter(Boolean);
}

// 时长：.3s / 0.3s / 300ms；前后必须是空白、逗号、括号或结尾，避免把 steps(4) 里的数字当时长
const DURATION = /(?:^|[\s(])(?:\d+|\d*\.\d+)(?:ms|s)(?=$|[\s,)])/i;

// 缓动：关键字、两个函数，或引用了名字里带 eas 的 CSS 变量
const EASING = /(?:^|[\s(])(?:ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end)(?=$|[\s,)])|cubic-bezier\s*\(|steps\s*\(|var\s*\(\s*--[\w-]*eas/i;

// 去掉时长、缓动、动画方向/填充等关键字后，剩下的才是「属性名 / keyframes 名」
const NON_PROP = /(?:^|\s)(?:infinite|alternate|alternate-reverse|forwards|backwards|both|none|normal|reverse|paused|running)(?=$|\s)/gi;

function restOf(seg) {
  return seg
    .replace(new RegExp(DURATION.source, 'gi'), ' ')
    .replace(new RegExp(EASING.source, 'gi'), ' ')
    .replace(NON_PROP, ' ')
    .trim();
}

export const rules = [
  {
    id: 'MOTION-09',
    run(ctx) {
      const decls = SHORTHANDS.flatMap((prop) => ctx.decl(prop));
      if (!decls.length) return ctx.skip('MOTION-09', '样式里没有 transition/animation 简写，无法判断');

      let analyzed = 0;
      const picked = new Set();

      for (const d of decls) {
        const value = String(ctx.resolveVar(d.value) || '')
          .replace(/\/\*[\s\S]*?\*\//g, ' ')
          .replace(/!important/gi, ' ')
          .trim();
        if (!value) continue;

        for (const seg of splitTop(value)) {
          if (!DURATION.test(seg)) continue;
          analyzed++;
          if (EASING.test(seg)) continue;
          // 变量里可能藏着缓动，也可能藏着时长：拿不准就不判
          if (/var\s*\(/i.test(seg)) continue;
          if (!restOf(seg)) continue; // 只有时长（如 `animation: 2s`），没有属性/名字可谈
          const key = `${d.prop}|${d.sel}|${seg}`;
          if (picked.has(key)) continue;
          picked.add(key);
          const shown = seg.length > 20 ? `${seg.slice(0, 19)}…` : seg;
          ctx.push(
            ctx.lineOf(d.sel) || 1,
            'MOTION-09',
            `${d.prop}: ${shown} 缺缓动，浏览器会套默认 ease；请显式写缓动`,
          );
        }
      }

      if (!analyzed) ctx.skip('MOTION-09', '简写里没有时长，判不出有没有缓动');
    },
  },
];
