/**
 * scan.mjs — 把标记为 detect: scanner 的原子落成真检查。
 *
 * 为什么要有它：上游 avoid-ai-design 的教训是「目录标了 ⚙，脚本里没规则」——
 * 文档与实现一漂移，可检测性就退化成装饰。这里的每条规则都**必须**对应一个
 * 真实存在的原子 ID，且 store 里该原子的 detect 必须是 scanner。
 *
 * 规则分两处：本文件里 2026-04 那批内联的 32 条，以及 core/scan/rules/*.mjs 里按域拆开的 85 条
 * （公共解析在 core/scan/core.mjs，登记在 core/scan/registry.mjs）。2026-11-14 拆分时没有重写
 * 原来那 32 条——能跑的代码不动，是这类迁移唯一省心的做法。
 *
 * 本文件是**纯函数库**：不读 argv、不读环境、不调 process.exit。
 * CLI 在 core/scan/cli.mjs；宿主可以只调 scanText()。
 *
 * 局限（先说清楚，免得当成质量保证）：
 *   - 只读 CSS/HTML 源码，不看渲染像素；
 *   - 对比度只算「同一规则块里同时声明了 color 与 background」的情况，跨选择器继承算不出来；
 *   - 这是启发式，误报率不为零。它给的是线索，不是判决。
 */
import {
  hexToRgb, hslToRgb, toRgb, hasAlpha, luminance, contrast, rgbToHsl, hueGap,
  VOID_TAGS, lineAt, maskNonMarkup, attrOf, hasAttr, hasRole, elementAt,
  focusableInfo, focusablesIn, elementsWithRole, makeCtx,
} from './core.mjs';
import { runRules } from './registry.mjs';

// ---------- 规则 ----------

/**
 * 扫一个文件。
 * @param {string} file 显示用的文件名（只进报告，不落盘）
 * @param {string} text 源码
 * @param {Map<string, object>} atomById 原子 ID → 原子（severity/title/detect 的来源；
 *        缺表就必须由调用方先失败，因为 push() 靠它过滤 → 缺表等于「零命中」的假清白）
 * @returns {{findings: object[], skipped: string[]}}
 */
export function scanText(file, text, atomById) {
  const findings = [];
  const skipped = [];
  const lines = text.split(/\r?\n/);
  const push = (line, id, msg, extra = {}) => {
    const atom = atomById.get(id);
    if (!atom) return; // 没有原子就不许出规则：防止凭空发明
    findings.push({ file, line, id, severity: atom.severity || 'P2', title: atom.title, msg, ...extra });
  };

  // ---------- 按规则块解析 CSS ----------
  const styleBlocks = [];
  const cssText = file.endsWith('.html') || file.endsWith('.htm')
    ? [...text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n')
    : text;

  const blockRe = /([^{}]+)\{([^{}]*)\}/g;
  let m;
  while ((m = blockRe.exec(cssText))) {
    const sel = m[1].trim().split('\n').pop().trim();
    if (!sel || sel.startsWith('@')) continue;
    styleBlocks.push({ sel, body: m[2] });
  }

  // CSS 变量解析：现代页面普遍用 var(--x) 存色值，不解析就等于看不见
  const varMap = new Map();
  for (const vm of cssText.matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g)) varMap.set(vm[1], vm[2].trim());
  const resolveVar = (v, depth = 0) => {
    if (!v || depth > 4) return v;
    const vm = v.match(/^var\(\s*(--[\w-]+)\s*(?:,\s*([^)]*))?\)$/);
    if (!vm) return v.trim();
    return resolveVar((varMap.get(vm[1]) ?? vm[2] ?? '').trim(), depth + 1);
  };

  for (const b of styleBlocks) {
    const colorRaw = (b.body.match(/(?:^|[;\s])color\s*:\s*([^;}]+)/) || [])[1];
    const bgRaw = (b.body.match(/(?:^|[;\s])background(?:-color)?\s*:\s*([^;}]+)/) || [])[1];
    const color = resolveVar(colorRaw);
    const bg = resolveVar(bgRaw);
    const sizeM = b.body.match(/font-size\s*:\s*([\d.]+)(px|rem|em)/);
    const size = sizeM ? (sizeM[2] === 'px' ? +sizeM[1] : +sizeM[1] * 16) : null;

    // RU-CL-05 对比度
    const c1 = toRgb(color), c2 = toRgb(bg);
    if (c1 && c2) {
      const r = contrast(c1, c2);
      const large = size !== null && (size >= 24 || (size >= 19 && /font-weight\s*:\s*(bold|[6-9]00)/.test(b.body)));
      const need = large ? 3 : 4.5;
      if (r < 1.05) {
        // 同色：多半是「未选中时不可见」的状态占位，静态扫描判不了，交给人
        skipped.push(`${b.sel} 的 color 与 background 同色（${color}），可能是状态占位，需人工确认`);
      } else if (hasAlpha(bgRaw) || hasAlpha(colorRaw)) {
        skipped.push(`${b.sel} 用了半透明色（${bgRaw || colorRaw}），叠在什么上面才算数，静态扫描判不了`);
      } else if (r < need) {
        push(0, 'RU-CL-05', `${b.sel}: ${color} on ${bg} = ${r.toFixed(2)}:1，低于 ${need}:1`, { ratio: +r.toFixed(2) });
      }
    }

    // RU-TY-02 字号阶梯用 em
    if (/font-size\s*:\s*[\d.]+em/.test(b.body)) {
      push(0, 'RU-TY-02', `${b.sel}: font-size 用了 em，会随父级字号换算而掉出阶梯`);
    }

    // RU-CL-03 现算明暗
    if (/\b(lighten|darken)\s*\(/.test(b.body)) {
      push(0, 'RU-CL-03', `${b.sel}: 用 ${/\b(lighten|darken)\b/.exec(b.body)[1]}() 现算颜色`);
    }

    // RU-TY-06 全大写无字距
    if (/text-transform\s*:\s*uppercase/.test(b.body) && !/letter-spacing/.test(b.body)) {
      push(0, 'RU-TY-06', `${b.sel}: uppercase 未加 letter-spacing`);
    }

    // TYPO-02 行高带单位：带单位会先算成长度再继承，子元素行距走样
    const lh = b.body.match(/line-height\s*:\s*([\d.]+)(px|%|em|rem)\b/);
    if (lh && !/(?:^|[;\s])height\s*:/.test(b.body)) {
      push(1, 'TYPO-02', `${b.sel}: line-height 用了 ${lh[1]}${lh[2]}，带单位会随级联走样；改成无单位数值`);
    }

    // RU-LY-05（百分比定尺寸）故意不在这里：它标的是 judgment——
    // 「除非它真该随容器缩放」这一半只有读意图才判得了。规则不能越过原子的档位。
  }

  // ---------- 字号阶梯：底部密、顶部疏（RU-TY-01） ----------
  const sizes = [...new Set([...cssText.matchAll(/font-size\s*:\s*([\d.]+)(px|rem)/g)]
    .map((m) => (m[2] === 'rem' ? +m[1] * 16 : +m[1])))].sort((a, b) => a - b);
  if (sizes.length >= 4) {
    const gaps = sizes.slice(1).map((v, i) => v - sizes[i]);
    const bottom = gaps[0];
    const top = gaps[gaps.length - 1];
    if (top < bottom) {
      push(0, 'RU-TY-01', `字号阶梯 ${sizes.join('/')}px：最大两档只差 ${top}px，最小两档却差 ${bottom}px——顶部该跳得更开`);
    }
  }

  // ---------- 标题层级（TYPO-10）：下级标题不能比上级还大 ----------
  const headingSizes = [];
  for (const b of styleBlocks) {
    const lv = (b.sel.match(/\bh([1-6])\b/) || [])[1];
    if (!lv) continue;
    const fs = b.body.match(/font-size\s*:\s*([\d.]+)(px|rem|em)/);
    if (!fs) continue;
    headingSizes.push({ level: +lv, size: fs[2] === 'px' ? +fs[1] : +fs[1] * 16 });
  }
  headingSizes.sort((a, b) => a.level - b.level);
  for (let i = 1; i < headingSizes.length; i++) {
    const prev = headingSizes[i - 1];
    const cur = headingSizes[i];
    if (cur.size >= prev.size) {
      push(1, 'TYPO-10', `h${prev.level} 是 ${prev.size}px，h${cur.level} 是 ${cur.size}px——下级不比上级小，读起来像同一层`);
    }
  }

  // ---------- 渐变两端色相（RU-CL-08） ----------
  // 注意：色标里常带 hsl(...)/rgb(...) 的右括号，不能用 [^)]* 截断，取到声明结尾为止
  for (const g of cssText.matchAll(/(?:linear|radial|conic)-gradient\(([^;}]+)\)/g)) {
    const stops = [...g[1].matchAll(/(#[0-9a-fA-F]{3,8}\b|hsla?\([^)]*\)|rgba?\([^)]*\))/g)].map((x) => x[1]);
    const hs = stops.map((c) => { const rgb = toRgb(c); return rgb ? rgbToHsl(rgb) : null; })
      .filter((x) => x && x.h !== null && x.s > 0.05)
      .map((x) => x.h);
    if (hs.length >= 2) {
      let worst = 0;
      for (let i = 0; i < hs.length; i++) for (let j = i + 1; j < hs.length; j++) worst = Math.max(worst, hueGap(hs[i], hs[j]));
      if (worst > 30) push(1, 'RU-CL-08', `渐变色相隔了 ${Math.round(worst)}°，中段容易混出发脏的第三种色`);
    }
  }

  // ---------- 动效时长与属性（MOTION-04 / 05 / 16） ----------
  const durs = [...cssText.matchAll(/(?:animation|transition)(?:-duration)?\s*:\s*([^;}]+)/g)]
    .flatMap((m) => [...m[1].matchAll(/([\d.]+)\s*(ms|s)\b/g)].map((x) => (x[2] === 'ms' ? +x[1] : +x[1] * 1000)));
  for (const d of new Set(durs)) {
    if (d < 100) push(1, 'MOTION-04', `动效时长 ${d}ms 短于 100ms，快到看不见`);
    if (d > 500) push(1, 'MOTION-05', `动效时长 ${d}ms 超过 500ms，界面会显得拖`);
  }
  for (const m of cssText.matchAll(/(?:transition|animation)\s*:\s*([^;}]+)/g)) {
    const props = m[1].match(/\b(width|height|top|left|right|bottom|margin(?:-[\w-]+)?)\b/g);
    if (props) push(1, 'MOTION-16', `过渡/动画直接动 ${[...new Set(props)].join(' / ')}，会触发重排；改用 transform / opacity`);
  }

  // ---------- 文本层：直引号（TYPO-15）、语言声明（IDP-04） ----------
  if (/\.html?$/i.test(file)) {
    const noStyle = text.replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<script[\s\S]*?<\/script>/gi, ' ');
    const htmlTag = (noStyle.match(/<html\b[^>]*>/i) || [])[0];
    if (htmlTag && !/\blang\s*=/i.test(htmlTag)) {
      push(2, 'IDP-04', '<html> 没有 lang 属性，读屏不知道用哪种语言发音');
    }
    const visible = noStyle.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ');
    const straight = visible.match(/["']/g);
    if (straight) {
      push(2, 'TYPO-15', `可见文本里有 ${straight.length} 个直引号，中文页面应换弯引号（“ ” ‘ ’）`);
    }
  }

  // ---------- 文案模式（VALE 系列，GDS vale 规则的静态 HTML 版） ----------
  // 来源 alphagov/gds-vale-styles（MIT）。vale 原生只覆盖 Markdown，这里把其中
  // 有固定词表/固定形态的几条移植到 HTML 源码。
  // 局限：只读可见文本，不读属性值（placeholder / alt / aria-label / title 里的文案不判）；
  // <code>/<pre>/<blockquote>/<q>/<script>/<style>/<template>/<textarea> 整段跳过——
  // 缩略式、重复词在示例与引用里是正常的。只认英文 token，中文的同义毛病判不了。
  // 每条都按「文本节点」判、不跨标签拼词：宁可漏报，也不把两个元素接成一句假话。
  if (/\.html?$/i.test(file)) {
    const decodeEntities = (s) => s
      .replace(/&(?:#8217|rsquo|#39|apos);/gi, "'")
      .replace(/&(?:#8216|lsquo);/gi, "'")
      .replace(/&(?:#8220|ldquo);/gi, '"')
      .replace(/&(?:#8221|rdquo);/gi, '"')
      .replace(/&(?:nbsp|#160);/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&(?:lt|gt|quot);/gi, ' ')
      .replace(/&[a-z][a-z0-9]*;|&#\d+;/gi, ' ');
    const copySrc = text
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<template[\s\S]*?<\/template>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<(code|pre|blockquote|q|samp|kbd|textarea)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ');
    const copyNodes = copySrc.split(/<[^>]*>/).map(decodeEntities).map((s) => s.trim()).filter(Boolean);
    // 行号回查：实体解码后可能对不上原文，找不到整段就退回第一个词
    const lineOfCopy = (needle) => {
      let i = text.indexOf(needle);
      if (i < 0) i = text.indexOf(needle.split(/[\s,.;:!?]+/)[0]);
      return i < 0 ? 0 : text.slice(0, i).split('\n').length;
    };

    // VALE-01 否定缩略式（vale: Contractions，只取「否定形展开」这一半）
    // 正向缩略（it is → it's）是偏好不是禁令，硬判会把正常英文全标红，故不做。
    const NEG_EXPAND = new Map([
      ["isn't", 'is not'], ["aren't", 'are not'], ["wasn't", 'was not'], ["weren't", 'were not'],
      ["haven't", 'have not'], ["hasn't", 'has not'], ["won't", 'will not'], ["don't", 'do not'],
      ["doesn't", 'does not'], ["didn't", 'did not'], ["can't", 'cannot'], ["couldn't", 'could not'],
      ["shouldn't", 'should not'],
    ]);
    for (const node of copyNodes) {
      for (const m of node.matchAll(/\b(?:isn|aren|wasn|weren|haven|hasn|won|don|doesn|didn|can|couldn|shouldn)['’]t\b/gi)) {
        const fix = NEG_EXPAND.get(m[0].toLowerCase().replace('’', "'"));
        if (!fix) continue;
        push(lineOfCopy(m[0]), 'VALE-01', `英文文案不用否定缩略式：「${m[0]}」改成「${fix}」`);
        break;
      }
    }

    // VALE-02 全大写情态词（vale: NoCapsInSpecs）
    // 只认整词全大写，且节点里要有小写字母、至少 4 个词：单词徽章（OPTIONAL）、
    // 全大写标签（THIS FIELD IS REQUIRED）与代码里的枚举名不判。
    const specRe = /\b(?:MUST\s+NOT|SHALL\s+NOT|SHOULD\s+NOT|MUST|SHALL|SHOULD|REQUIRED|RECOMMENDED|OPTIONAL|MAY)\b/g;
    for (const node of copyNodes) {
      if (!/[a-z]/.test(node)) continue;
      if (node.split(/\s+/).length < 4) continue;
      const hit = [...node.matchAll(specRe)][0];
      if (!hit) continue;
      push(lineOfCopy(hit[0]), 'VALE-02', `「${hit[0]}」用全大写当强调；改成小写「${hit[0].toLowerCase()}」，强调交给句式`);
    }

    // VALE-03 冗长短语（vale: TooWordy，只取多词、且有固定短替换的一小撮）
    // 局限：vale 的 215 个 token 里单字词（multiple / maximum / however / it is）误报太多，
    // 不搬；这里只抄多词且改写无歧义的一小部分，宁可少报。
    const WORDY = [
      [/\ba number of\b/gi, 'some'],
      [/\bby means of\b/gi, 'with'],
      [/\bdue to the fact that\b/gi, 'because'],
      [/\beach and every\b/gi, 'each'],
      [/\bfirst and foremost\b/gi, 'first'],
      [/\bfor the purpose of\b/gi, 'to'],
      [/\bin accordance with\b/gi, 'under'],
      [/\bin excess of\b/gi, 'more than'],
      [/\bin lieu of\b/gi, 'instead of'],
      [/\bin order to\b/gi, 'to'],
      [/\bin the event that\b/gi, 'if'],
      [/\bin the near future\b/gi, 'soon'],
      [/\bprior to\b/gi, 'before'],
      [/\bwith respect to\b/gi, 'about'],
      [/\bwhether or not\b/gi, 'whether'],
    ];
    for (const node of copyNodes) {
      for (const [re, fix] of WORDY) {
        re.lastIndex = 0;
        const m = re.exec(node);
        if (!m) continue;
        push(lineOfCopy(m[0]), 'VALE-03', `「${m[0]}」太绕，改成「${fix}」`);
        break; // 每个文本节点报一处就够
      }
    }

    // VALE-04 连续重复同一个词（vale: repetition）
    // 误报边界：had had / that that / very very 是正常英语，白名单放掉；
    // 同一节点内只报一次，避免一段里刷屏。vale 只查字母数字 token 的紧邻重复，
    // 跨标签（<b>the</b> the）与中文叠词不在射程内——宁可漏报，不拼假句子。
    const REPEAT_OK = new Set(['had', 'that', 'very', 'no']);
    for (const node of copyNodes) {
      for (const m of node.matchAll(/\b([A-Za-z]{3,})\s+\1\b/gi)) {
        if (REPEAT_OK.has(m[1].toLowerCase())) continue;
        push(lineOfCopy(m[0]), 'VALE-04', `「${m[1]} ${m[1]}」连续重复同一个词；除非有意强调，删掉一个`);
        break;
      }
    }
  }

  // ---------- 主题与锚点（WEB-01 / WEB-02） ----------
  // 两条都来自从业者规范（wheel），只判「有没有做」，不判做得好不好。
  // 注意 `prefers-color-scheme:` 里含 `color-scheme:`，所以要用后顾断言排除它，否则永远不触发。
  if (/prefers-color-scheme\s*:\s*dark/.test(cssText) && !/(?<!prefers-)color-scheme\s*:/.test(cssText)) {
    push(1, 'WEB-01', '写了深色主题（prefers-color-scheme: dark）却没有 color-scheme 声明：滚动条与原生控件仍按浅色画');
  }
  if (/\.html?$/i.test(file)) {
    const sticky = /position\s*:\s*(?:sticky|fixed)/i.test(cssText);
    const anchored = /<h[1-6]\b[^>]*\bid\s*=\s*["'][^"']+["']/i.test(text);
    if (sticky && anchored && !/scroll-margin/i.test(cssText)) {
      push(1, 'WEB-02', '有粘性/固定页头与带 id 的标题，但没有 scroll-margin：锚点跳转会把标题压在页头底下');
    }
  }

  // ---------- DOM 结构层：只读标签与属性，不做渲染 ----------
  // 局限：用正则近似而非真解析；由 JS 动态生成的节点看不到。它给的是线索，不是判决。
  if (/\.html?$/i.test(file)) {
    const labelFor = new Set([...text.matchAll(/<label\b[^>]*\bfor\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]));
    const wrappedIds = new Set();
    let hasWrappedLabel = false;
    for (const m of text.matchAll(/<label\b[^>]*>([\s\S]*?)<\/label>/gi)) {
      if (!/<(?:input|select|textarea)\b/i.test(m[1])) continue;
      hasWrappedLabel = true;
      for (const idm of m[1].matchAll(/<(?:input|select|textarea)\b[^>]*\bid\s*=\s*["']([^"']+)["']/gi)) wrappedIds.add(idm[1]);
    }

    // IDP-16 输入控件要有绑定的标签
    for (const m of text.matchAll(/<(input|select|textarea)\b([^>]*)>/gi)) {
      const tag = m[1].toLowerCase();
      const attrs = m[2];
      const type = (attrs.match(/\btype\s*=\s*["']([^"']+)["']/i) || [])[1]?.toLowerCase();
      if (tag === 'input' && ['hidden', 'submit', 'reset', 'button', 'image'].includes(type)) continue;
      if (/\baria-label(?:ledby)?\s*=/.test(attrs)) continue;
      const id = (attrs.match(/\bid\s*=\s*["']([^"']+)["']/i) || [])[1];
      if (id && (labelFor.has(id) || wrappedIds.has(id))) continue;
      if (!id && hasWrappedLabel) continue; // 无 id 又存在包裹式 label，正则判不出它是否被包着，跳过
      push(0, 'IDP-16', `<${tag}> 没有关联的 <label>（也没有 aria-label），读屏读不出这里要填什么`);
    }

    // IDP-14 按钮就该是 button
    for (const m of text.matchAll(/<(div|span)\b([^>]*\bonclick\s*=[^>]*)>/gi)) {
      push(0, 'IDP-14', `<${m[1].toLowerCase()}> 用 onclick 当按钮：不可聚焦、键盘按不到；改成 <button>`);
    }

    // IDP-05 每个交互元素都要有可访问名称
    const textOf = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
    const hasImgAlt = (s) => /<img\b[^>]*\balt\s*=\s*["'][^"']+["']/i.test(s);
    for (const m of text.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
      if (!/\bhref\s*=/.test(m[1])) continue;
      if (/\baria-label\s*=|\btitle\s*=/.test(m[1])) continue;
      if (textOf(m[2]).length || hasImgAlt(m[2])) continue;
      push(0, 'IDP-05', '链接没有可读文字（无文本、无 aria-label/title、图片也没有 alt），读屏只会念「链接」');
    }
    for (const m of text.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)) {
      if (/\baria-label\s*=|\btitle\s*=/.test(m[1])) continue;
      if (textOf(m[2]).length || hasImgAlt(m[2])) continue;
      push(0, 'IDP-05', '按钮没有可读文字，读屏只会念「按钮」');
    }

    // WEB-03 图片要带显式宽高
    // 局限：只认 width/height 属性里的数字，不解析 CSS 尺寸与 aspect-ratio 容器；
    // 用容器比例兜底的图仍会报——那是本规则没覆盖的写法，不是误判。
    for (const m of text.matchAll(/<img\b([^>]*)>/gi)) {
      const attrs = m[1];
      if (/\bwidth\s*=\s*["']?\d/.test(attrs) && /\bheight\s*=\s*["']?\d/.test(attrs)) continue;
      const line = text.slice(0, m.index).split('\n').length;
      push(line, 'WEB-03', '<img> 没写显式 width/height；图片到达前浏览器算不出占位，下方内容会跳');
    }

    // ---------- APG 复合控件结构（APG-07 / 08 / 11 / 12 / 16 / 17 / 18） ----------
    // 全部只读源码里的标签与属性，不看运行期状态。注释与 <script>/<style>/<template> 正文先抹成空白
    // （长度不变，行号不受影响）——注释掉的旧标记不该算结构。
    const src = maskNonMarkup(text);

    // APG-07 单选组只占一个 Tab 停靠点：组内显式 tabindex="0" 的元素要恰好 1 个。
    // 只认自定义 radio（role="radio"）：原生 <input type="radio"> 的 roving tabindex 由浏览器管，
    // 数它永远是 0，会把正确写法判死——整组跳过。
    // 典型误报：tabindex 由 JS 在运行期才写上（源码里还没有）；组里掺了不是 radio 的控件。
    for (const g of elementsWithRole(src, 'radiogroup')) {
      const inner = src.slice(g.innerStart, g.innerEnd);
      if (/<input\b[^>]*\btype\s*=\s*["']radio["']/i.test(inner)) continue;
      if (!/\brole\s*=\s*["']radio["']/i.test(inner)) continue;
      const zeros = [...inner.matchAll(/<[a-zA-Z][\w:-]*\b[^>]*\btabindex\s*=\s*["']?0["']?[^>]*>/gi)];
      if (zeros.length === 1) continue;
      const line = lineAt(src, g.index);
      push(line, 'APG-07', zeros.length
        ? `radiogroup 里有 ${zeros.length} 个 tabindex="0"：组内只该有一个停靠点，其余写 -1`
        : 'radiogroup 里没有 tabindex="0"：整组进不了 Tab 序列，键盘用户到不了这一组');
    }

    // APG-08 手风琴标题里只能有一个按钮，且它是标题的唯一子元素。
    // 先认「手风琴标题」再查结构：heading 自身或内部带 aria-expanded / aria-controls，
    // 或者 heading 整体绑了 onclick（点击区铺满标题、键盘 Tab 不到的典型写法）。
    // 只凭「heading 里有 button」不认——普通标题里放一枚复制/播放图标按钮不是手风琴标题。
    // 典型误报：徽标若由 CSS ::before 生成，源码里没有元素，不会命中；反过来把 sr-only
    // 辅助文字放进 heading 会被报——这正是 APG 要的（button 必须是唯一子元素）。
    // 边界：用 <a aria-expanded> 做披露标题也会命中——APG 要求标题文字装在 button 里，
    // 链接的展开态语义本来就不该这么用。
    for (const h of src.matchAll(/<h([1-6])\b([^>]*)>([\s\S]*?)<\/h\1>/gi)) {
      const attrs = h[2] || '';
      const inner = h[3] || '';
      const looks = /aria-(?:expanded|controls)\s*=/i.test(inner) || /aria-(?:expanded|controls)\s*=/i.test(attrs)
        || /\bonclick\s*=/i.test(attrs);
      if (!looks) continue;
      const line = lineAt(src, h.index);
      const innerStart = h.index + h[0].indexOf('>') + 1;
      let btn = null;
      for (const b of inner.matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>/g)) {
        if (b[1].toLowerCase() === 'button' || hasRole(b[2] || '', 'button')) { btn = { offset: b.index }; break; }
      }
      if (!btn) {
        push(line, 'APG-08', `h${h[1]} 带展开态/点击行为却没有 button：读屏不报它是个可操作的开关`);
        continue;
      }
      const el = elementAt(src, innerStart + btn.offset);
      const rest = el ? inner.slice(0, btn.offset) + inner.slice(el.end - innerStart) : inner;
      const extra = rest.replace(/<!--[\s\S]*?-->/g, '').match(/<([a-zA-Z][\w:-]*)\b/);
      const btnCount = [...inner.matchAll(/<button\b|<[a-zA-Z][\w:-]*\b[^>]*\brole\s*=\s*["']button["']/gi)].length;
      if (btnCount > 1) push(line, 'APG-08', `h${h[1]} 里有 ${btnCount} 个 button：标题里只能有一个`);
      else if (extra) push(line, 'APG-08', `h${h[1]} 的 button 之外还有 <${extra[1].toLowerCase()}>：按钮要是标题的唯一子元素`);
    }

    // APG-11 列表的选中态只能用一种写法。
    // 两处判：(1) 同一元素同时带 aria-selected 与 aria-checked——同一份选中事实写了两遍；
    // (2) 同一 role="listbox" 里，一部分 role="option" 用 aria-selected、另一部分用 aria-checked。
    // 局限：aria-checked 只在 role="option" 上算数——选项里嵌一个真 checkbox 控件是另一回事，不判。
    // 典型误报：把 aria-checked 写在 option 上表示复选是合法写法；只有同时又留 aria-selected 才是违规。
    for (const t of src.matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>/g)) {
      const a = t[2] || '';
      if (!/\baria-selected\s*=/.test(a) || !/\baria-checked\s*=/.test(a)) continue;
      const line = lineAt(src, t.index);
      push(line, 'APG-11', `<${t[1].toLowerCase()}> 同时写了 aria-selected 与 aria-checked：读屏只能挑一个念，另一处是永远对不上的第二真相`);
    }
    for (const g of elementsWithRole(src, 'listbox')) {
      const inner = src.slice(g.innerStart, g.innerEnd);
      let sel = 0;
      let chk = 0;
      for (const o of inner.matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>/g)) {
        if (!hasRole(o[2] || '', 'option')) continue;
        if (/\baria-selected\s*=/.test(o[2])) sel++;
        if (/\baria-checked\s*=/.test(o[2])) chk++;
      }
      if (!sel || !chk) continue;
      const line = lineAt(src, g.index);
      push(line, 'APG-11', `listbox 里 ${sel} 个选项用 aria-selected、${chk} 个用 aria-checked：同一列表两套选中语义`);
    }

    // APG-12 微调框的 aria-valuenow 要跟着值走。
    // 静态只做一件事：把 aria-valuenow 和同标签的 value 比一次数字。运行期「改了几次没同步」这里
    // 看不见，能判的只有源码里已经自相矛盾的写法。
    // 原生 <input type="number|range"> 由浏览器维护值映射、本就不该写 aria-valuenow，跳过。
    // 典型误报：value 是模板表达式（{{ qty }} / {qty}）或「自动」这类非数字文本——取不到数字就放过。
    const numOf = (s) => {
      const m = String(s).match(/-?\d+(?:\.\d+)?/);
      return m ? Number(m[0]) : null;
    };
    for (const t of src.matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>/g)) {
      const name = t[1].toLowerCase();
      const a = t[2] || '';
      if (!hasRole(a, 'spinbutton')) continue;
      const type = (attrOf(a, 'type') || '').toLowerCase();
      if (name === 'input' && (type === 'number' || type === 'range')) continue;
      const line = lineAt(src, t.index);
      const now = attrOf(a, 'aria-valuenow');
      if (now === null) {
        push(line, 'APG-12', 'role="spinbutton" 上没有 aria-valuenow：读屏拿不到当前值');
        continue;
      }
      const value = attrOf(a, 'value');
      if (value === null) continue; // 值写在文本里或由运行期生成，取不到，不猜
      const n = numOf(now);
      const v = numOf(value);
      if (n === null || v === null) continue;
      if (Math.abs(n - v) > 1e-9) push(line, 'APG-12', `aria-valuenow="${now}" 与 value="${value}" 对不上：屏幕上是新值，读屏念旧值`);
    }

    // APG-16 网格的每个单元格都要能接住焦点。
    // 判据：格子上有 tabindex（值不论，-1 也是可编程聚焦），或格子里有可聚焦后代（a[href]/button/…）。
    // 局限：渲染时才由 JS 补 tabindex 的表格判不了；宁可少报——格子里包着 <label>+input 时会数到
    // input、不报，纯文本格才是要报的那一种。
    // 典型误报：CSS 隐藏（display:none）的格子也在遍历里，它确实没写 tabindex，于是仍会被报。
    for (const g of elementsWithRole(src, 'grid')) {
      const cells = [];
      for (const c of src.slice(g.innerStart, g.innerEnd).matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>/g)) {
        const a = c[2] || '';
        if (!hasRole(a, 'gridcell') && !hasRole(a, 'columnheader') && !hasRole(a, 'rowheader')) continue;
        cells.push({ index: g.innerStart + c.index, attrs: a });
      }
      for (const c of cells) {
        if (hasAttr(c.attrs, 'tabindex')) continue;
        const cell = elementAt(src, c.index);
        if (!cell) continue;
        if (focusablesIn(src, cell.innerStart, cell.innerEnd).length) continue;
        const line = lineAt(src, c.index);
        push(line, 'APG-16', 'gridcell 既没有 tabindex，里面也没有可聚焦元素：方向键走到这一格就断了');
      }
    }

    // APG-17 网格在 Tab 序列里只占一个停靠点。
    // 停靠点 = 显式 tabindex="0" 的元素 + 没写 tabindex 的原生可聚焦元素（a[href]/button/input/…）；
    // tabindex="-1" 算「可聚焦但不在序列里」，不计。0 个和多于 1 个都报。
    // 局限：CSS 隐藏（display:none / visibility:hidden）看不见，被藏掉的停靠点仍会被数进来。
    // 典型误报：停靠点由 JS 在运行期加上、或整张表的键盘入口由外层控件代理——会各差一个。
    for (const g of elementsWithRole(src, 'grid')) {
      const stops = focusablesIn(src, g.innerStart, g.innerEnd).filter((f) => f.tabbable);
      if (stops.length === 1) continue;
      const line = lineAt(src, g.index);
      push(line, 'APG-17', stops.length
        ? `grid 里有 ${stops.length} 个 Tab 停靠点：整表只该留一个（其余 tabindex="-1"）`
        : 'grid 里没有进入 Tab 序列的元素：键盘用户进不了这张表');
    }

    // APG-18 收起的手风琴面板不能留下可聚焦内容。
    // 面板靠 aria-controls 找：收起状态写在开关的 aria-expanded="false" 上，静态也只有这条线连得起来；
    // 没有 aria-controls 的手风琴（面板靠 DOM 顺序相邻）判不了——宁可少报。
    // hidden 本身是正确做法（整棵子树离开 Tab 序列），不报；只有 CSS 把 [hidden] 重新 display 出来
    // 时才报，那才是「视觉上藏了、Tab 还进得去」的真身。aria-hidden="true" 不改变 Tab 序列，照样报。
    // 典型误报：面板靠 CSS 类（.panel{display:none}）收起、源码里没有 hidden 属性时仍会被报——
    // 计算样式静态算不出来；面板里只有一个 tabindex="-1" 的容器不算，它不在序列里。
    const hiddenShown = /(?:^|[,{}\s])(?:\[hidden\]|\*\[hidden\])\s*\{[^}]*\bdisplay\s*:\s*(?!none)\S/i.test(cssText);
    for (const t of src.matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>/g)) {
      const a = t[2] || '';
      if ((attrOf(a, 'aria-expanded') || '').toLowerCase() !== 'false') continue;
      const controls = attrOf(a, 'aria-controls');
      if (!controls) continue;
      for (const id of controls.split(/\s+/).filter(Boolean)) {
        const idRe = new RegExp(`(?:^|\\s)id\\s*=\\s*["']${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i');
        let hit = null;
        for (const p of src.matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>/g)) {
          if (idRe.test(p[2] || '')) { hit = p; break; }
        }
        if (!hit) continue;
        const panel = elementAt(src, hit.index);
        if (!panel) continue;
        if (hasAttr(panel.attrs, 'hidden') && !hiddenShown) continue;
        const targets = focusablesIn(src, panel.innerStart, panel.innerEnd).filter((f) => f.tabbable);
        if (!targets.length) continue;
        const line = lineAt(src, hit.index);
        push(line, 'APG-18', `收起的面板 #${id} 里还有 ${targets.length} 个可聚焦元素（如 <${targets[0].name}>）：Tab 会走进看不见的区域`);
      }
    }
  }

  // ---------- 间距尺度 ----------
  // RU-SP-04 / RU-SP-06 说的是「事先定好的那张表」，不是页面上用到的每一个数值。
  // 所以先找表：:root 里名字像 spacing 的自定义属性。找不到表就跳过，不猜。
  const scaleProps = [];
  for (const m2 of cssText.matchAll(/:root\s*\{([\s\S]*?)\}/g)) {
    for (const d of m2[1].matchAll(/(--[\w-]+)\s*:\s*(-?[\d.]+)(px|rem)/g)) {
      if (!/(space|spacing|gap|size|step|scale|rhythm|s-?\d|--s$)/i.test(d[1])) continue;
      scaleProps.push({ name: d[1], value: d[3] === 'rem' ? +d[2] * 16 : +d[2] });
    }
  }
  const scale = [...new Set(scaleProps.map((p) => p.value))].sort((a, b) => a - b);
  const spacing = [];
  const spRe = /(?:padding|margin|gap|row-gap|column-gap)(?:-(?:top|right|bottom|left))?\s*:\s*([^;}]+)/g;
  let s;
  while ((s = spRe.exec(cssText))) {
    for (const tok of s[1].split(/\s+/)) {
      const mm = tok.match(/^(-?[\d.]+)(px|rem)$/);
      if (!mm) continue;
      const v = mm[2] === 'rem' ? +mm[1] * 16 : +mm[1];
      if (v > 0) spacing.push(v);
    }
  }
  const used = [...new Set(spacing)].sort((a, b) => a - b);

  if (scale.length >= 3) {
    // RU-SP-04 表内相邻档差不足 25%
    for (let i = 1; i < scale.length; i++) {
      const r = scale[i] / scale[i - 1];
      if (r < 1.25) push(0, 'RU-SP-04', `尺度 ${scale[i - 1]}px / ${scale[i]}px 只差 ${((r - 1) * 100).toFixed(0)}%，小于约 25%`, { pair: [scale[i - 1], scale[i]] });
    }
    // RU-SP-06 用了表外的值
    for (const v of used) {
      if (!scale.includes(v)) push(0, 'RU-SP-06', `间距用了 ${v}px，不在声明的尺度表 [${scale.join('/')}] 内`, { value: v });
    }
  } else {
    skipped.push('RU-SP-04 / RU-SP-06：页面没有声明间距尺度（:root 里找不到 spacing 类变量），无法判断，跳过。');
  }

  // ---------- 按域划分的检查（rules/*） ----------
  // 上面那批是 2026-04 手写进单文件的；这一批按设计域拆成模块，每条自带跳过理由。
  runRules(makeCtx({ file, text, cssText, blocks: styleBlocks, varMap, resolveVar, push, skipped }));

  // 行号定位：从消息里取选择器或数值，回文件里找第一处出现
  for (const f of findings) {
    if (f.line) continue;
    const selM = f.msg.match(/^([.#\w-]+)\s*:/);
    const numM = f.msg.match(/(\d+(?:\.\d+)?)px/);
    const needle = selM ? selM[1] : (numM ? numM[1] + 'px' : null);
    if (!needle) continue;
    const i = lines.findIndex((l) => l.includes(needle));
    if (i >= 0) f.line = i + 1;
  }
  return { findings, skipped };
}

// ---------- 本文件到此为止 ----------
// 以前这里是 CLI（argv、退出码、打印）。搬进 core 后 CLI 在 core/scan/cli.mjs：
// 宿主里调 scanText() 的调用方不该被 process.exit 和 stdio 牵连。
