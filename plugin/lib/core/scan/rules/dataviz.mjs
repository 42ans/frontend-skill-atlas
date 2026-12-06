// dataviz — 图表结构类的 4 条规则（DATA-01 / 08 / 11 / 14）。
//
// 共同前提：只看 HTML 页面，而且必须先在页面里认出「图表结构」（刻度文本 + 柱形/折线）。
// 手写 SVG 与 div 拼的图表没有统一结构，所以这里认的是结构特征，不是某个图表库的类名：
//   - 刻度：SVG <text> 的文本，或 class/id 带 axis/tick 词元、自身文本是一个数或一个短词的元素；
//   - 柱形：class/id 带 bar/column 词元的元素（排掉进度条/工具栏/导航栏），
//           或同一个 SVG 里长宽比 ≥1.5、短边 ≥4、不铺满画布的 <rect>（至少 2 个）；
//   - 折线：带刻度文本的 SVG 里的 <polyline>，或带 ≥2 个连线命令的 <path>。
// 认不出来就 skip：表单、文章、卡片这类没有图表的页面不该被这几条命中。
// 明确不判：配色与高亮占比（DATA-22 已降为 judgment）、渲染后的像素尺寸与对比度、
// 轴标题措辞、以及由 JS 在运行期才生成的图表（源码里没有刻度，只能 skip）。
import { elementAt } from '../core.mjs';

const TICK_WORDS = new Set([
  'axis', 'axes', 'tick', 'ticks', 'xaxis', 'yaxis',
  'axislabel', 'ticklabel', 'xtick', 'ytick', 'scale', 'gridline', 'gridlines',
]);

// 一个刻度文本该长什么样：可以带单位/千分位，但不能带别的词
const NUM_RE = /^[-+−]?\s*[¥$€£]?\s*\d[\d,]*(?:\.\d+)?\s*(?:%|‰|[kK万]|亿|千)?$/;
const DATE_RE = /\d\s*年|\d{1,2}\s*月|\d{1,2}\s*[日号]|季度|[Qq][1-4](?![\d.])|^\d{4}[-/.]\d{1,2}(?:[-/.]\d{1,2})?$|^(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*$|^周[一二三四五六日天]$|^\d{1,2}:\d{2}$/i;

const parseNum = (s) => {
  const t = String(s).trim();
  if (!NUM_RE.test(t)) return null;
  const n = parseFloat(t.replace(/−/g, '-').replace(/[^\d.+-]/g, ''));
  return Number.isFinite(n) ? n : null;
};
const isDate = (s) => DATE_RE.test(String(s).trim());

// 类名切成词元：`yAxisRight` / `y-axis-right` / `chart_y2` 都切成 y/axis/right 这类词
const wordsOf = (s) => String(s || '')
  .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
  .toLowerCase()
  .split(/[^a-z0-9]+/)
  .filter(Boolean);

const numAttr = (v) => {
  const m = String(v ?? '').match(/-?\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : null;
};

const svgWidth = (ctx, s) => {
  const vb = String(ctx.attr(s.attrs, 'viewBox') || '').trim().split(/[\s,]+/).map(Number);
  return vb.length === 4 && vb[2] > 0 ? vb[2] : null;
};

// 按某个坐标聚成一列/一排；同一列里的元素坐标差不超过 tol
function cluster(items, key, tol = 6) {
  const groups = [];
  for (const it of items) {
    if (it[key] === null || it[key] === undefined) continue;
    let g = groups.find((x) => Math.abs(x.key - it[key]) <= tol);
    if (!g) { g = { key: it[key], items: [] }; groups.push(g); }
    g.items.push(it);
    g.key = g.items.reduce((s, t) => s + t[key], 0) / g.items.length;
  }
  return groups;
}

// 页面上像刻度的文本：SVG 的 <text>，加上 class/id 带 axis/tick 的短文本元素
function collectTicks(ctx) {
  const out = [];
  for (const s of ctx.els('svg')) {
    const inner = ctx.masked.slice(s.innerStart, s.innerEnd);
    const width = svgWidth(ctx, s);
    for (const m of inner.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/gi)) {
      const text = ctx.txt(m[2]);
      if (!text) continue;
      const a = m[1] || '';
      out.push({
        text, index: s.innerStart + m.index, src: 'svg', width, orient: null,
        num: parseNum(text), x: numAttr(ctx.attr(a, 'x')), y: numAttr(ctx.attr(a, 'y')),
      });
    }
  }
  for (const m of ctx.masked.matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>/g)) {
    const attrs = m[2] || '';
    const cls = `${ctx.attr(attrs, 'class') || ''} ${ctx.attr(attrs, 'id') || ''}`.trim();
    if (!cls || !/axis|tick/i.test(cls)) continue; // 先粗筛，省掉 elementAt
    const words = wordsOf(cls);
    if (!words.some((w) => TICK_WORDS.has(w))) continue;
    const el = elementAt(ctx.masked, m.index);
    if (!el) continue;
    const text = ctx.txt(ctx.masked.slice(el.innerStart, el.innerEnd));
    // 容器（把整列刻度拼起来的那个 div）不是刻度：带空白或太长的一律不算
    if (!text || /\s/.test(text) || text.length > 10) continue;
    const num = parseNum(text);
    if (num === null && isDate(text)) continue;
    out.push({
      text, index: m.index, src: 'dom', width: null,
      num,
      x: null, y: null,
      orient: words.includes('x') || words.includes('xaxis') ? 'x'
        : words.includes('y') || words.includes('yaxis') ? 'y' : null,
    });
  }
  return out;
}

function hasBars(ctx) {
  // 1) 带 bar/column 词元的元素；进度条、工具栏这类同形不同物的先排掉
  for (const m of ctx.masked.matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>/g)) {
    const attrs = m[2] || '';
    const cls = `${ctx.attr(attrs, 'class') || ''} ${ctx.attr(attrs, 'id') || ''}`;
    if (!/bar|column/i.test(cls)) continue;
    const words = wordsOf(cls);
    if (words.some((w) => /progress|toolbar|navbar|sidebar|scrollbar|menubar|rating/.test(w))) continue;
    if (words.some((w) => w === 'bar' || w === 'bars' || w === 'column' || w === 'columns')) return true;
  }
  // 2) SVG 里手画的条形：短边够厚（不是网格线）、长宽比够大（不是图例色块）、不铺满画布
  for (const s of ctx.els('svg')) {
    const inner = ctx.masked.slice(s.innerStart, s.innerEnd);
    const vb = svgWidth(ctx, s);
    let bars = 0;
    for (const m of inner.matchAll(/<rect\b([^>]*)>/gi)) {
      const w = numAttr(ctx.attr(m[1], 'width'));
      const h = numAttr(ctx.attr(m[1], 'height'));
      if (!(w > 0) || !(h > 0)) continue;
      if (Math.min(w, h) < 4) continue;
      if (Math.max(w, h) / Math.min(w, h) < 1.5) continue;
      if (vb && w > vb * 0.9) continue;
      bars++;
    }
    if (bars >= 2) return true;
  }
  return false;
}

function hasLines(ctx) {
  for (const s of ctx.els('svg')) {
    const inner = ctx.masked.slice(s.innerStart, s.innerEnd);
    if (!/<text\b/i.test(inner)) continue; // 没有刻度文本的 svg 多半是图标
    if (/<polyline\b/i.test(inner)) return true;
    for (const m of inner.matchAll(/<path\b([^>]*)>/gi)) {
      const d = ctx.attr(m[1], 'd') || '';
      if ((d.match(/[LlHhVvCcSsQqTtAa]/g) || []).length < 2) continue;
      if (/\bstroke\s*=|line|series|chart|trend|spark/i.test(m[1])) return true;
    }
  }
  return false;
}

// 图表的坐标轴模型：纵轴取最左那一列数值刻度，横轴取最下面那一排
function chartModel(ctx) {
  const ticks = collectTicks(ctx);
  const geo = ticks.filter((t) => t.src === 'svg' && t.x !== null && t.y !== null);
  const cols = cluster(geo, 'x')
    .filter((c) => new Set(c.items.map((t) => t.y)).size >= 2
      && c.items.filter((t) => t.num !== null).length >= 2);
  cols.sort((a, b) => a.key - b.key);
  const rows = cluster(geo, 'y')
    .filter((r) => r.items.length >= 2 && new Set(r.items.map((t) => t.x)).size >= 2);
  rows.sort((a, b) => b.key - a.key);

  const yCol = cols[0] || null;
  const yMean = yCol ? yCol.items.reduce((s, t) => s + t.y, 0) / yCol.items.length : null;
  // 横轴必须落在纵轴刻度整体的下方，否则可能是图例或标题，不认
  const xRow = rows.find((r) => yMean === null || r.key >= yMean) || null;

  const yTicks = yCol
    ? yCol.items.filter((t) => t.num !== null)
    : ticks.filter((t) => t.src === 'dom' && t.orient === 'y' && t.num !== null);
  const xTicks = xRow ? xRow.items : ticks.filter((t) => t.src === 'dom' && t.orient === 'x');
  const numericTicks = ticks.filter((t) => t.num !== null);
  const rowNums = xRow ? xRow.items.filter((t) => t.num !== null) : [];
  const valueTicks = yTicks.length >= 2 ? yTicks
    : rowNums.length >= 2 ? rowNums
      : numericTicks;

  // 画布宽度：优先 viewBox，没有就退到最右那个刻度的 x
  const width = geo.find((t) => t.width)?.width || (geo.length ? Math.max(...geo.map((t) => t.x)) : null);
  // 横轴刻度该铺开在画布上；挤在一角的更可能是图例，判不了
  const rowSpan = xRow ? Math.max(...xRow.items.map((t) => t.x)) - Math.min(...xRow.items.map((t) => t.x)) : 0;
  const spreadOk = !width || rowSpan >= width * 0.4;
  // 一条横轴要么是数字、要么是日期、要么是类目。同一排里混着日期或多个数字，
  // 说明图例/标注也挤在这一排，分不清哪几个才是刻度——不判。
  const rowItems = xRow ? xRow.items : [];
  const rowMixed = rowItems.some((t) => isDate(t.text))
    || rowItems.filter((t) => t.num !== null).length > 1;
  const catSource = xRow ? (spreadOk && !rowMixed ? xTicks : []) : xTicks;
  const xCats = catSource.filter((t) => t.num === null && !isDate(t.text) && t.text.length <= 8);

  return {
    ticks, yTicks, xTicks, numericTicks, valueTicks, xCats, cols, rows, xRow, width,
  };
}

// 第二根纵轴：要么 class/id 直接叫 y2 / axis-right / secondary，要么 SVG 里真有左右两列数值刻度
function secondAxis(ctx, m) {
  for (const t of ctx.masked.matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>/g)) {
    const attrs = t[2] || '';
    const cls = `${ctx.attr(attrs, 'class') || ''} ${ctx.attr(attrs, 'id') || ''}`.trim();
    if (!cls) continue;
    const w = wordsOf(cls);
    const named = w.includes('y2')
      || (w.includes('axis') && (w.includes('right') || w.includes('secondary') || w.includes('second') || w.includes('2')))
      || (w.includes('secondary') && w.includes('y'));
    if (!named) continue;
    const el = elementAt(ctx.masked, t.index);
    if (!el) continue;
    const inside = ctx.txt(ctx.masked.slice(el.innerStart, el.innerEnd));
    if ((inside.match(/-?\d+(?:\.\d+)?/g) || []).length < 2) continue; // 空的轴容器，判不了
    return { label: cls.split(/\s+/)[0], index: t.index };
  }
  if (m.cols.length >= 2) {
    const left = m.cols[0];
    const right = m.cols[m.cols.length - 1];
    const span = m.width || 0;
    if (span > 0 && (right.key - left.key) > span * 0.3) {
      return { label: '右侧一列数值刻度', index: right.items[0].index };
    }
  }
  return null;
}

export const rules = [
  {
    id: 'DATA-01',
    run(ctx) {
      if (!ctx.isHtml) return;
      if (!hasBars(ctx)) return ctx.skip('DATA-01', '没识别到图表结构（页面上没有柱形）');
      const m = chartModel(ctx);
      const ticks = m.valueTicks;
      if (ticks.length < 2) return ctx.skip('DATA-01', '没识别到图表结构（刻度文本解析不出数字）');
      const min = ticks.reduce((a, b) => (a.num <= b.num ? a : b));
      if (min.num <= 0) return; // 有零基线，这条不成立
      if (ticks.every((t) => Number.isInteger(t.num) && t.num >= 1900 && t.num <= 2100)) {
        return ctx.skip('DATA-01', '刻度全是年份，分不出哪一列是数值轴');
      }
      ctx.push(ctx.lineAt(min.index), 'DATA-01',
        `纵轴最小刻度 ${min.text}，柱形却不从 0 起：端点长度差会被放大`);
    },
  },
  {
    id: 'DATA-08',
    run(ctx) {
      if (!ctx.isHtml) return;
      const ticks = collectTicks(ctx).filter((t) => t.num !== null);
      if (ticks.length < 2) return ctx.skip('DATA-08', '没识别到图表结构（刻度文本解析不出数字）');
      const bad = [];
      const seen = new Set();
      for (const t of ticks) {
        const bare = t.text.replace(/[\s%‰]/g, '');
        if (!/^-?\d[\d,]*\.\d*0$/.test(bare)) continue;
        const fixed = bare.replace(/\.?0+$/, '');
        if (fixed === bare.replace(/,/g, '') || fixed === bare) continue;
        if (seen.has(t.text)) continue;
        seen.add(t.text);
        bad.push({ t, fixed });
      }
      if (!bad.length) return; // 刻度没有尾零，这条不成立
      for (const b of bad.slice(0, 3)) {
        ctx.push(ctx.lineAt(b.t.index), 'DATA-08',
          `刻度「${b.t.text}」的尾零不带信息，写成「${b.fixed}」就够`);
      }
    },
  },
  {
    id: 'DATA-11',
    run(ctx) {
      if (!ctx.isHtml) return;
      if (!hasLines(ctx)) return ctx.skip('DATA-11', '没识别到图表结构（没有折线或路径）');
      const m = chartModel(ctx);
      if (m.xCats.length < 2) return ctx.skip('DATA-11', '横轴刻度读不出分类文本（不是无序类目）');
      const names = m.xCats.slice(0, 3).map((c) => c.text).join('/');
      ctx.push(ctx.lineAt(m.xCats[0].index), 'DATA-11',
        `横轴「${names}」是无序分类，折线会暗示不存在的连续关系`);
    },
  },
  {
    id: 'DATA-14',
    run(ctx) {
      if (!ctx.isHtml) return;
      const m = chartModel(ctx);
      const chart = m.valueTicks.length >= 2 || hasBars(ctx) || hasLines(ctx);
      if (!chart) return ctx.skip('DATA-14', '没识别到图表结构（没有刻度也没有柱形/折线）');
      const sec = secondAxis(ctx, m);
      if (!sec) return ctx.skip('DATA-14', '只认到一根纵轴，没有第二个纵轴的迹象');
      ctx.push(ctx.lineAt(sec.index), 'DATA-14',
        `图里还有第二根纵轴（${sec.label}）：两套量程同图，读者会读出并不存在的相关`);
    },
  },
];
