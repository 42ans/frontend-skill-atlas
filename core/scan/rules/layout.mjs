// layout — IDP-25 / SOC-08。
//
// 共同前提：只判 HTML 源码里的 DOM 顺序，不判渲染顺序（CSS order / flex-direction 重排看不到）；
// 日期只认能唯一解析成公历某一天的写法：YYYY-MM-DD、YYYY/MM/DD、YYYY.MM.DD、YYYY 年 M 月 D 日。
//
// 明确不判：
//   - 「昨天」「3 天前」「刚刚」这类相对时间——没有基准日，猜不出先后；
//   - 01/02/2024 这类月日次序有歧义的写法，以及只有年月的精度；
//   - 同一列表里日期格式混用（含分隔符不同）时不猜顺序，直接 skip；
//   - 置顶、按热度混排等业务排序看不出意图，不在射程内。

const pad2 = (n) => String(n).padStart(2, '0');

// 公历校验：2024-02-30 这类不存在的日期不许通过
function makeDate(y, mo, d) {
  const year = +y;
  const month = +mo;
  const day = +d;
  if (!(year >= 1900 && year <= 2100)) return null;
  if (!(month >= 1 && month <= 12) || !(day >= 1 && day <= 31)) return null;
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (dt.getUTCFullYear() !== year || dt.getUTCMonth() !== month - 1 || dt.getUTCDate() !== day) return null;
  return { ts: dt.getTime(), shown: `${year}-${pad2(month)}-${pad2(day)}` };
}

// 顺序：先数字分隔符（年在前），再中文年月日。第一处匹配即为该条目的日期。
const TEXT_DATE = /(\d{4})\s*([-/.])\s*(\d{1,2})\s*([-/.])\s*(\d{1,2})|(\d{4})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日?/;

function parseTextDate(s) {
  const m = TEXT_DATE.exec(String(s || ''));
  if (!m) return null;
  if (m[1] !== undefined) {
    // 2024-01/02 这种混用分隔符的写法，格式本身就不统一
    if (m[2] !== m[4]) return { ambiguous: true };
    const p = makeDate(m[1], m[3], m[5]);
    return p ? { ...p, fmt: `iso${m[2]}` } : null;
  }
  const p = makeDate(m[6], m[7], m[8]);
  return p ? { ...p, fmt: 'zh' } : null;
}

// <time datetime="…"> 只认到「日」的完整 ISO；只有年月或带歧义的一律不猜
const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/;

function parseIsoDate(s) {
  const m = ISO_DATE.exec(String(s || '').trim());
  if (!m) return null;
  const p = makeDate(m[1], m[2], m[3]);
  return p ? { ...p, fmt: 'iso-' } : null;
}

function itemDate(ctx, inner) {
  const times = [...inner.matchAll(/<time\b([^>]*)>([\s\S]*?)<\/time>/gi)];
  // 一个条目里两个 <time>（发布 + 更新）判不出该用哪个排序
  if (times.length > 1) return { ambiguous: true };
  if (times.length === 1) {
    const dt = ctx.attr(times[0][1], 'datetime');
    const byAttr = dt ? parseIsoDate(dt) : null;
    if (byAttr) return byAttr;
    const byText = parseTextDate(ctx.txt(times[0][2]));
    if (byText) return byText;
  }
  return parseTextDate(ctx.txt(inner));
}

export const rules = [
  {
    id: 'IDP-25',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('IDP-25', '不是 HTML，无法判断文章结构');

      const reported = new Set();
      let containers = 0;
      let withH1 = 0;

      for (const el of ctx.els(/^(main|article)$/)) {
        containers++;
        const inner = ctx.masked.slice(el.innerStart, el.innerEnd);
        const h1 = /<h1\b/i.exec(inner);
        if (!h1) continue;
        withH1++;

        const before = inner.slice(0, h1.index);
        const timeM = /<time\b/i.exec(before);
        const text = ctx.txt(before);
        const dateM = TEXT_DATE.exec(text);
        if (!timeM && !dateM) continue;

        let shown = '日期';
        let dateIndex = h1.index;
        if (timeM) {
          dateIndex = timeM.index;
          const full = /<time\b([^>]*)>([\s\S]*?)<\/time>/i.exec(before);
          if (full) {
            const dt = ctx.attr(full[1], 'datetime');
            shown = ctx.txt(full[2]) || dt || '日期';
          }
        } else {
          const rawM = TEXT_DATE.exec(before);
          if (rawM) dateIndex = rawM.index;
          shown = dateM[0];
        }

        const line = ctx.lineAt(el.innerStart + dateIndex);
        if (reported.has(line)) continue;
        reported.add(line);
        const short = shown.length > 20 ? `${shown.slice(0, 19)}…` : shown;
        ctx.push(line, 'IDP-25', `${el.name} 里 h1 前先出现日期「${short}」，按标题跳读会漏掉；把 h1 提到最前`);
      }

      if (!containers) return ctx.skip('IDP-25', '页面没有 <main>/<article> 容器');
      if (!withH1) return ctx.skip('IDP-25', 'main/article 里没有 h1，判不出文章从哪开始');
    },
  },
  {
    id: 'SOC-08',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('SOC-08', '不是 HTML，无法判断列表顺序');

      const lists = [...ctx.els(/^(ul|ol)$/)];
      if (!lists.length) return ctx.skip('SOC-08', '页面没有 ul/ol 列表');

      const items = [...ctx.els('li')];
      const reasons = [];
      let judged = 0;

      for (const list of lists) {
        const inner = ctx.masked.slice(list.innerStart, list.innerEnd);
        if (/<(ul|ol)\b/i.test(inner)) {
          reasons.push('列表含嵌套列表，条目边界判不清');
          continue;
        }

        const own = items.filter((li) => li.index >= list.innerStart && li.index < list.innerEnd);
        if (own.length < 3) {
          reasons.push('列表条目少于 3 条');
          continue;
        }

        const dates = [];
        let ambiguous = false;
        for (const li of own) {
          const d = itemDate(ctx, ctx.masked.slice(li.innerStart, li.innerEnd));
          if (d && d.ambiguous) { ambiguous = true; break; }
          if (d) dates.push(d);
        }
        if (ambiguous) {
          reasons.push('条目日期有歧义（多个 time 或分隔符混用）');
          continue;
        }
        if (dates.length < 3) {
          reasons.push('能解析的日期少于 3 个');
          continue;
        }
        if (new Set(dates.map((d) => d.fmt)).size > 1) {
          reasons.push('日期格式不统一，不猜顺序');
          continue;
        }

        let asc = false;
        let desc = false;
        for (let i = 1; i < dates.length; i++) {
          if (dates[i].ts > dates[i - 1].ts) asc = true;
          else if (dates[i].ts < dates[i - 1].ts) desc = true;
        }
        if (asc && desc) {
          reasons.push('日期既非升序也非降序，顺序本身是乱的');
          continue;
        }

        judged++;
        // 全等时顺序看不出来；desc 才是期望的倒序，只有升序算命中
        if (!asc) continue;
        const first = dates[0].shown;
        const last = dates[dates.length - 1].shown;
        ctx.push(ctx.lineAt(own[0].index), 'SOC-08', `列表 ${dates.length} 条按日期升序（${first} → ${last}），最新帖在最后；默认应倒序`);
      }

      if (!judged) {
        const why = reasons[0] || '没有能解析出日期顺序的列表';
        ctx.skip('SOC-08', `无法判断：${why}`);
      }
    },
  },
];
