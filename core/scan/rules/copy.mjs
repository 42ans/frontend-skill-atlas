/**
 * copy — copy 域的 14 条静态检查。
 *
 * 共同前提：
 *   - 只判 HTML 的**可见文本节点**：标签之间的一段文字算一个节点，不跨标签拼句子。
 *   - `<script>/<style>/<template>/<code>/<pre>/<blockquote>/<q>/<textarea>` 与注释整段跳过，
 *     `<samp>/<kbd>`（行内代码）同理；属性值一律不读，只有 GOVUK-05 读 aria-label。
 *   - 只认字面形态，不认意图：同一句话在营销页上是风格、在错误提示里是毛病，静态分不出来。
 *
 * **使用场景**：这一组假设你扫的是**产品界面**。在规范站/文档站上它们会大面积命中
 * （句子本来就长、破折号本来就是行文工具、正文里的直引号很正常），那不是误报，是拿错了表——
 * 2026-11-14 在 245 个上游文档页上抽过：中位 1 条/页，最吵的就是 VOICE-19（127/百页）与 DS-08（44/百页）。
 *
 * 明确不判：
 *   - DS-08 / DS-09 / VOICE-19 只判英文（节点里拉丁字母为主、汉字占比 <25%）。
 *     中文破折号、中文「很/非常」不归这三条管。
 *   - DS-09 只认一撮高频加强词，不扫全部 -ly 副词——quickly / usually 这类有实义的词误报太高。
 *   - GOVUK-07 只判错误语境（error/invalid/alert 容器内，或以「错误」开头），
 *     成功提示里出现 please 不算。
 *   - SOC-15 只在能找到 ≥2 个举报入口、且措辞分属不同词族时报。
 *   - USWDS-12 只看整块提示（role=alert / alert、toast、warning、success 容器，
 *     或 error-summary / error-banner），字段级 `.field-error` 不按横幅判。
 *   - VOICE-12 只看 toast/notice/alert/hint/helper 这些提示容器，正文里的分号不判。
 */
import { elementAt } from '../core.mjs';

const SKIP_TAGS = /^(?:code|pre|blockquote|q|textarea|script|style|template|samp|kbd)$/i;

// 把源码切成「标签之间」的文本段：标签与跳过区间的字符都当分隔符，保留原下标。
function visibleNodes(ctx) {
  const src = ctx.masked;
  const cuts = [];
  for (const m of src.matchAll(/<[^>]*>/g)) cuts.push([m.index, m.index + m[0].length]);
  for (const el of ctx.els(SKIP_TAGS)) cuts.push([el.index, el.end]);
  cuts.sort((x, y) => x[0] - y[0]);
  const segs = [];
  let pos = 0;
  for (const [a, b] of cuts) {
    if (a > pos) segs.push([pos, a]);
    if (b > pos) pos = b;
  }
  if (pos < src.length) segs.push([pos, src.length]);
  const out = [];
  for (const [a, b] of segs) {
    const raw = src.slice(a, b);
    const text = ctx.txt(raw);
    if (!text) continue;
    const lead = raw.length - raw.replace(/^\s+/, '').length;
    const index = a + lead;
    out.push({ text, index, line: ctx.lineAt(index) });
  }
  return out;
}

const clip = (s, n = 20) => {
  const t = String(s).replace(/\s+/g, ' ').trim();
  return t.length > n ? `${t.slice(0, n)}…` : t;
};

// 英文判定：必须有拉丁字母，且汉字占「字母」的比例低于 25%。
// 中文页面里夹一个英文品牌名不该让英文规则开火。
const isEnglish = (s) => {
  const letters = String(s).replace(/[^A-Za-z\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g, '');
  if (!/[A-Za-z]/.test(letters)) return false;
  const cjk = (letters.match(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g) || []).length;
  return cjk / letters.length < 0.25;
};

// class 与 id 的 token：提示容器、错误容器都靠它们认。
const tokensOf = (ctx, attrs) => [
  ctx.attr(attrs, 'class'), ctx.attr(attrs, 'id'),
].filter(Boolean).join(' ').split(/\s+/).filter(Boolean);

// 通用元素块扫描：match(attrs, tagName, ctx) 决定要不要，返回范围与纯文本。
function blocksBy(ctx, match) {
  const src = ctx.masked;
  const out = [];
  for (const m of src.matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>/g)) {
    const attrs = m[2] || '';
    if (!match(attrs, m[1].toLowerCase(), ctx)) continue;
    const el = elementAt(src, m.index);
    if (!el) continue;
    out.push({
      index: m.index,
      innerStart: el.innerStart,
      innerEnd: el.innerEnd,
      end: el.end,
      line: ctx.lineAt(m.index),
      text: ctx.txt(src.slice(el.innerStart, el.innerEnd)),
    });
  }
  return out;
}

const ERROR_TOKEN = /(?:error|invalid)/i;
const SUCCESS_TOKEN = /(?:success|saved|complete|done)/i;
const ALERT_TOKEN = /(?:alert|toast|warning|success)/i;
const BANNER_TOKEN = /(?:summary|banner)/i;
const HINT_TOKEN = /(?:toast|notice|alert|hint|helper)/i;

// 错误语境：带 error/invalid，或带 alert 语义但这块不是成功提示。
// 「成功提示里不抓 please」是 GOVUK-07 的硬边界，所以 alert + success 的组合要排掉。
const errorBlocks = (ctx) => blocksBy(ctx, (attrs, _name, c) => {
  const toks = tokensOf(c, attrs);
  const errish = toks.some((t) => ERROR_TOKEN.test(t))
    || String(c.attr(attrs, 'aria-invalid') || '').toLowerCase() === 'true'
    || c.hasAttr(attrs, 'data-error');
  if (errish) return true;
  const alertish = c.hasRole(attrs, 'alert') || toks.some((t) => /alert/i.test(t));
  return alertish && !toks.some((t) => SUCCESS_TOKEN.test(t));
});

const alertBlocks = (ctx) => blocksBy(ctx, (attrs, _name, c) => {
  const toks = tokensOf(c, attrs);
  return c.hasRole(attrs, 'alert')
    || toks.some((t) => ALERT_TOKEN.test(t))
    || (toks.some((t) => ERROR_TOKEN.test(t)) && toks.some((t) => BANNER_TOKEN.test(t)));
});

const hintBlocks = (ctx) => blocksBy(ctx, (attrs, _name, c) =>
  c.hasRole(attrs, 'alert')
  || c.hasRole(attrs, 'status')
  || tokensOf(c, attrs).some((t) => HINT_TOKEN.test(t)));

export const rules = [
  // DS-01 不写「不是 X，而是 Y」的对偶。
  // 只认三个句式：不是…而是 / 并非…而是 / 不只是…更是；中间跨度限 40 字，避免跨句误配。
  {
    id: 'DS-01',
    run(ctx) {
      if (!ctx.isHtml) return;
      const patterns = [
        /(?:不是|并非|不再是)[^。！？!?；;\n]{1,40}?而是/,
        /(?:不只是|不仅仅是|不仅是|不单是|不光是)[^。！？!?；;\n]{1,40}?更是/,
      ];
      for (const n of visibleNodes(ctx)) {
        for (const re of patterns) {
          const m = n.text.match(re);
          if (!m) continue;
          ctx.push(n.line, 'DS-01', `否定式对偶「${clip(m[0])}」：删掉否定半句，直接说肯定那半`);
          break;
        }
      }
    },
  },

  // DS-06 开场先报幕。只认「句首/句号后」的报幕句，句中的「说实话」这类口语不判。
  {
    id: 'DS-06',
    run(ctx) {
      if (!ctx.isHtml) return;
      const patterns = [
        /(?:^|[。！？!?])\s*(?:那么[，,]?\s*)?接下来[，,]?\s*(?:我们|让|就)?[^。！？!?]{0,12}?(?:一起|看看|来看|了解|聊聊|说说|进入|开始|探索|拆解|上手|走进)/,
        /(?:^|[。！？!?])\s*(?:那么[，,]?\s*)?(?:让|请让)我们[^。！？!?]{0,12}?(?:一起|看看|来看|了解|聊聊|说说|进入|开始|探索|拆解|上手|走进)/,
        /(?:^|[。！？!?])\s*话不多说/,
        /(?:^|[。！？!?])\s*(?:首先|先)[，,]?\s*(?:说明一下|说一下|交代一下|声明一下)/,
      ];
      for (const n of visibleNodes(ctx)) {
        for (const re of patterns) {
          const m = n.text.match(re);
          if (!m) continue;
          ctx.push(n.line, 'DS-06', `报幕式开场「${clip(m[0])}」：删掉整段起跑，第一句就写事实`);
          break;
        }
      }
    },
  },

  // DS-08 英文破折号当连接符。
  // em dash（—）在英文散文里几乎只做破折号，见到就报；
  // en dash（–）只认「两侧都是小写词」的空格写法——Monday – Friday、2020–2024 这类范围不判。
  {
    id: 'DS-08',
    run(ctx) {
      if (!ctx.isHtml) return;
      // em dash 两侧都要求小写词头：全大写的「IDENTITY — PACKAGING」「KM — PACE」是标题分隔符，
      // 不是连接从句的破折号。en dash 同理只认小写词。
      const DASH = /(?<![A-Za-z])[a-z][\w'’]*\s+—\s+[a-z][\w'’]*|(?<![A-Za-z])[a-z][\w'’]*\s+–\s+[a-z][\w'’]*/;
      let english = 0;
      for (const n of visibleNodes(ctx)) {
        if (!isEnglish(n.text)) continue;
        english++;
        const m = n.text.match(DASH);
        if (!m) continue;
        ctx.push(n.line, 'DS-08', `英文用破折号连接从句「${clip(m[0])}」：换成逗号、冒号或句号`);
      }
      if (!english) ctx.skip('DS-08', '页面里没有英文文本，破折号用法不判');
    },
  },

  // DS-09 英文加强词。
  // 只收高频、删掉后意思不变的一撮；just 在 just now / just a moment 这类习语里放过。
  {
    id: 'DS-09',
    run(ctx) {
      if (!ctx.isHtml) return;
      const WORDS = [
        'really', 'very', 'just', 'literally', 'actually', 'simply', 'basically',
        'extremely', 'incredibly', 'absolutely', 'totally', 'completely', 'highly',
        'truly', 'utterly', 'definitely', 'certainly', 'obviously', 'essentially',
        'significantly', 'remarkably', 'genuinely',
      ];
      const re = new RegExp(`(?<![\\w@./-])(?:${WORDS.join('|')})(?![\\w@./-])`, 'gi');
      const JUST_SAFE = /^just\s+(?:now|then|a|an|the|in|on|at|for|like|as|before|after|yet|once|over|under|about|enough|because|this|that|these|those|one|two)\b/i;
      let english = 0;
      for (const n of visibleNodes(ctx)) {
        if (!isEnglish(n.text)) continue;
        english++;
        re.lastIndex = 0;
        let m;
        while ((m = re.exec(n.text))) {
          if (m[0].toLowerCase() === 'just' && JUST_SAFE.test(n.text.slice(m.index))) continue;
          ctx.push(n.line, 'DS-09', `英文加强词「${m[0]}」：删掉它意思不变，语气交给事实`);
          break;
        }
      }
      if (!english) ctx.skip('DS-09', '页面里没有英文文本，加强词不判');
    },
  },

  // FLUENT-28 别夸用户的问题好。
  // 英文只认「评价词 + 问题/工作」的组合与句首的 Awesome!/Amazing!；中文认「好问题 / 问得好」。
  {
    id: 'FLUENT-28',
    run(ctx) {
      if (!ctx.isHtml) return;
      const patterns = [
        /\bgreat\s+(?:question|point|catch|idea|job|work|start)\b/i,
        /\b(?:awesome|amazing|excellent|fantastic|wonderful|perfect|good)\s+(?:question|job|work|point|catch|start)\b/i,
        /\b(?:well\s+done|nice\s+work|good\s+job|great\s+job|nice\s+one)\b/i,
        /(?:^|[.!?]\s+)(?:awesome|amazing|excellent|fantastic)[!！]/i,
        /(?:^|[。！？!?])\s*(?:好问题|问得好|这个问题问得(?:很|真|太)?好|很棒的问题)/,
      ];
      for (const n of visibleNodes(ctx)) {
        for (const re of patterns) {
          const m = n.text.match(re);
          if (!m) continue;
          ctx.push(n.line, 'FLUENT-28', `评价性夸赞「${clip(m[0])}」：删掉开场评价，直接给答案`);
          break;
        }
      }
    },
  },

  // GOVUK-04 别把内部术语甩给用户。
  // 只认错误码、HTTP 状态名、Unauthorized、非法参数、validation failed 这几类体征。
  {
    id: 'GOVUK-04',
    run(ctx) {
      if (!ctx.isHtml) return;
      const patterns = [
        /\bERR_[A-Z0-9_]+\b/i,
        /\b0x[0-9a-f]{6,}\b/i,
        /\b(?:error|http|status)\s*(?:code)?\s*[:：]?\s*[45]\d{2}\b/i,
        /(?:错误码|错误代码|状态码)\s*[:：]?\s*\d{3}\b/,
        /\b[45]\d{2}\s+(?:Unauthorized|Forbidden|Bad Request|Not Found|Internal Server Error|Service Unavailable)\b/i,
        /\bUnauthorized\b/i,
        /\bvalidation\s+failed\b/i,
        /非法(?:参数|请求)/,
        /系统异常/,
        /请求被禁止/,
      ];
      for (const n of visibleNodes(ctx)) {
        for (const re of patterns) {
          const m = n.text.match(re);
          if (!m) continue;
          ctx.push(n.line, 'GOVUK-04', `内部术语「${clip(m[0])}」：翻成用户能做的事，错误码只留给日志与客服`);
          break;
        }
      }
    },
  },

  // GOVUK-05 标签末尾不加冒号。判 <label> 文本与 aria-label 值（只有这条读属性）。
  {
    id: 'GOVUK-05',
    run(ctx) {
      if (!ctx.isHtml) return;
      const src = ctx.masked;
      let seen = 0;
      for (const el of ctx.els('label')) {
        const text = ctx.txt(src.slice(el.innerStart, el.innerEnd));
        if (!text) continue;
        seen++;
        if (!/[:：]\s*$/.test(text)) continue;
        ctx.push(ctx.lineAt(el.index), 'GOVUK-05', `标签「${clip(text)}」以冒号结尾：去掉冒号与「请输入」，只留字段名`);
      }
      for (const m of src.matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>/g)) {
        const attrs = m[2] || '';
        if (!ctx.hasAttr(attrs, 'aria-label')) continue;
        const value = ctx.attr(attrs, 'aria-label');
        if (value === null) continue;
        seen++;
        if (!/[:：]\s*$/.test(value.trim())) continue;
        ctx.push(ctx.lineAt(m.index), 'GOVUK-05', `标签「${clip(value)}」以冒号结尾：去掉冒号，只留字段名`);
      }
      if (!seen) ctx.skip('GOVUK-05', '页面里没有 label 文本或 aria-label，标签写法不判');
    },
  },

  // GOVUK-07 错误文案的禁词。
  // 只在错误语境里判：error/invalid/alert 容器内，或这段文字本身以「错误」开头。
  // 英文禁词 please/sorry/valid/invalid/forbidden/illegal/oops；中文按语义对应（抱歉/请/无效/非法…）。
  {
    id: 'GOVUK-07',
    run(ctx) {
      if (!ctx.isHtml) return;
      const BANNED = [
        [/\bplease\b/i, 'please'],
        [/\bsorry\b/i, 'sorry'],
        [/\bvalid\b/i, 'valid'],
        [/\binvalid\b/i, 'invalid'],
        [/\bforbidden\b/i, 'forbidden'],
        [/\billegal\b/i, 'illegal'],
        [/\boops\b/i, 'oops'],
        [/抱歉/, '抱歉'],
        [/(?<![申邀提请宴聘呈])请(?![求教示假柬缨客])/, '请'],
        [/无效/, '无效'],
        [/非法/, '非法'],
        [/[您你]忘了/, '您忘了'],
        [/哎呀/, '哎呀'],
      ];
      const ranges = errorBlocks(ctx).map((b) => [b.index, b.end]);
      let judged = 0;
      for (const n of visibleNodes(ctx)) {
        const inError = ranges.some(([a, b]) => n.index >= a && n.index < b);
        const startsError = /^(?:错误|error\b)/i.test(n.text);
        if (!inError && !startsError) continue;
        judged++;
        let hit = null;
        for (const [re] of BANNED) {
          const m = n.text.match(re);
          if (m && (!hit || m.index < hit.index)) hit = m;
        }
        if (!hit) continue;
        ctx.push(n.line, 'GOVUK-07', `错误文案里的禁词「${clip(hit[0])}」：删掉客套与指责，直接说哪个字段要什么`);
      }
      if (!judged) ctx.skip('GOVUK-07', '页面里没有错误语境（error/alert 容器或「错误」开头的文案）');
    },
  },

  // SOC-15 举报入口措辞统一。
  // 只把「指向举报的入口」拉进来比：attrs（class/id/href/aria-label）里带 report/flag/abuse，
  // 或文案本身写的是举报/投诉/标记。文案里只是出现「反馈」不算，避免把普通反馈入口误并进来。
  {
    id: 'SOC-15',
    run(ctx) {
      if (!ctx.isHtml) return;
      const src = ctx.masked;
      const cands = [];
      for (const m of src.matchAll(/<([a-zA-Z][\w:-]*)([^>]*)>/g)) {
        const name = m[1].toLowerCase();
        const attrs = m[2] || '';
        const role = String(ctx.attr(attrs, 'role') || '').toLowerCase();
        if (!(name === 'a' || name === 'button' || role === 'button' || role === 'menuitem')) continue;
        const el = elementAt(src, m.index);
        if (!el) continue;
        const label = ctx.txt(src.slice(el.innerStart, el.innerEnd));
        if (!label || label.length > 40) continue;
        const hinted = /(?:report|flag|abuse)/i.test(attrs)
          || /举报|投诉|标记/.test(label)
          || /\b(?:report|flag)\b/i.test(label);
        if (!hinted) continue;
        const key = /举报/.test(label) ? '举报'
          : /投诉/.test(label) ? '投诉'
            : /反馈|feedback/i.test(label) ? '反馈'
              : /标记/.test(label) ? '标记'
                : /\breport/i.test(label) ? 'Report'
                  : /\bflag/i.test(label) ? 'Flag'
                    : null;
        if (!key) continue;
        cands.push({ key, label, line: ctx.lineAt(m.index), index: m.index });
      }
      if (!cands.length) {
        ctx.skip('SOC-15', '页面里找不到举报入口，措辞一致性无从比较');
        return;
      }
      const keys = [...new Set(cands.map((c) => c.key))];
      if (keys.length < 2) {
        ctx.skip('SOC-15', '举报入口只有一种措辞（或只有一处），无从比较');
        return;
      }
      ctx.push(cands[0].line, 'SOC-15', `举报入口用了 ${keys.map((k) => `「${k}」`).join(' / ')}：同一个动作只留一个名字`);
    },
  },

  // USWDS-12 提示首句要写类型。
  // 认整块提示（role=alert，或 alert/toast/warning/success 容器，或 error-summary/banner）；
  // 首句要以「错误 / 警告 / 已保存 / 成功 / Error / Saved…」这类类型词开头。
  {
    id: 'USWDS-12',
    run(ctx) {
      if (!ctx.isHtml) return;
      const ZH = ['错误', '警告', '已保存', '保存成功', '成功', '已提交', '已更新', '已删除', '已发送', '已复制', '已完成', '失败', '提示', '注意', '危险', '重要', '信息'];
      const EN = ['error', 'warning', 'success', 'saved', 'done', 'failed', 'updated', 'deleted', 'sent', 'copied', 'alert', 'caution', 'danger', 'note', 'info', 'information', 'important'];
      const firstSentence = (text) => String(text).split(/[。！？!?；;]|\.(?=\s|$)/)[0].trim();
      const blocks = alertBlocks(ctx);
      if (!blocks.length) {
        ctx.skip('USWDS-12', '页面里没有 alert/错误横幅类提示，首句写法不判');
        return;
      }
      // 只留最外层：toast 里常有 .toast-title / .toast-body 这类子块，
      // 逐个子块判会得到「提示首句『你』」这种碎片结论。
      const outer = blocks.filter((b) => !blocks.some((o) => o !== b && o.index <= b.index && o.end >= b.end));
      const seen = new Set();
      for (const b of outer) {
        if (!b.text || seen.has(b.text)) continue;
        seen.add(b.text);
        if (b.text.length > 400) continue; // 整块页面容器，不是一条提示
        const head = firstSentence(b.text).replace(/^[^A-Za-z0-9\u3400-\u9fff]+/, '');
        if (!head) continue;
        const lower = head.toLowerCase();
        if (ZH.some((w) => head.startsWith(w)) || EN.some((w) => lower.startsWith(w))) continue;
        ctx.push(b.line, 'USWDS-12', `提示首句「${clip(head)}」没写类型：用「错误：」「已保存」开头，别只靠颜色`);
      }
    },
  },

  // USWDS-13 问「曾用名」，不问「婚前姓」。
  {
    id: 'USWDS-13',
    run(ctx) {
      if (!ctx.isHtml) return;
      const re = /婚前姓(?:氏)?|娘家姓|maiden\s+(?:name|surname)/i;
      for (const n of visibleNodes(ctx)) {
        const m = n.text.match(re);
        if (!m) continue;
        ctx.push(n.line, 'USWDS-13', `用了「${clip(m[0])}」：改成「曾用名」，不预设性别与婚姻`);
      }
    },
  },

  // VOICE-12 提示里没有分号。
  // 只看 toast/notice/alert/hint/helper 容器（以及 role=alert/status）里的文本节点。
  {
    id: 'VOICE-12',
    run(ctx) {
      if (!ctx.isHtml) return;
      const blocks = hintBlocks(ctx);
      if (!blocks.length) {
        ctx.skip('VOICE-12', '页面里没有 toast/notice/alert/hint/helper 类提示，分号不判');
        return;
      }
      const nodes = visibleNodes(ctx);
      const seen = new Set();
      for (const b of blocks) {
        for (const n of nodes) {
          if (n.index < b.innerStart || n.index >= b.innerEnd) continue;
          if (seen.has(n.index)) continue;
          if (!/[；;]/.test(n.text)) continue;
          seen.add(n.index);
          ctx.push(n.line, 'VOICE-12', `提示里用了分号「${clip(n.text)}」：断成两句，一条提示只说一件事`);
        }
      }
    },
  },

  // VOICE-15 别把用户的东西叫「我的」。
  // 判 <a> 文本与 <nav> 里的文本节点；链接内部不再重复报。
  {
    id: 'VOICE-15',
    run(ctx) {
      if (!ctx.isHtml) return;
      const src = ctx.masked;
      const report = [];
      const covered = [];
      const navs = [...ctx.els('nav')];
      const anchors = [...ctx.els('a')];
      if (!anchors.length && !navs.length) {
        ctx.skip('VOICE-15', '页面里没有链接或导航，「我的」写法无从判断');
        return;
      }
      for (const el of anchors) {
        const label = ctx.txt(src.slice(el.innerStart, el.innerEnd));
        if (!/^我的/.test(label)) continue;
        report.push({ index: el.index, line: ctx.lineAt(el.index), label });
        covered.push([el.innerStart, el.innerEnd]);
      }
      const nodes = visibleNodes(ctx);
      for (const nav of navs) {
        for (const n of nodes) {
          if (n.index < nav.innerStart || n.index >= nav.innerEnd) continue;
          if (covered.some(([a, b]) => n.index >= a && n.index < b)) continue;
          if (!/^我的/.test(n.text)) continue;
          report.push({ index: n.index, line: n.line, label: n.text });
        }
      }
      const seen = new Set();
      for (const r of report) {
        if (seen.has(r.index)) continue;
        seen.add(r.index);
        ctx.push(r.line, 'VOICE-15', `导航/链接文案「${clip(r.label)}」以「我的」开头：去掉所有格，用页面位置说明归属`);
      }
    },
  },

  // VOICE-19 英文句子超过 30 词。
  // 只判英文句子；页面里没有成句英文时跳过（单个品牌词不算句子）。
  {
    id: 'VOICE-19',
    run(ctx) {
      if (!ctx.isHtml) return;
      let sentences = 0;
      for (const n of visibleNodes(ctx)) {
        if (!isEnglish(n.text)) continue;
        for (const s of n.text.split(/(?<=[.!?])\s+/)) {
          const words = s.match(/[A-Za-z][A-Za-z'’\-]*/g) || [];
          if (words.length < 5) continue;
          sentences++;
          if (words.length <= 30) continue;
          ctx.push(n.line, 'VOICE-19', `英文句子 ${words.length} 个词（>30）「${clip(s)}」：断成两句，一句一个动作`);
          break;
        }
      }
      if (!sentences) ctx.skip('VOICE-19', '页面里没有英文句子，句长不判');
    },
  },

  // CN-05 「人们」当主语。词级判定，不看上下文：中文的泛指本来有「大家」「人人」，
  // 硬造一个复数集体名词出来是西化产物（余光中《翻译乃大道》023）。
  {
    id: 'CN-05',
    run(ctx) {
      if (!ctx.isHtml) return;
      let seen = 0;
      for (const n of visibleNodes(ctx)) {
        if (!n.text.includes('人们')) continue;
        seen++;
        ctx.push(n.line, 'CN-05', `出现「人们」：「${clip(n.text)}」——换「大家」「人人」，或直接说清是谁`);
      }
      if (!seen) ctx.skip('CN-05', '页面里没有「人们」');
    },
  },

  // CN-06 空壳动词。只认三个没有歧义的：「作出」「存在着」「予以」。
  // 不判「进行」：它有大量正常用法（进行中、进行手术），判它就得读懂语义，那是人的活。
  {
    id: 'CN-06',
    run(ctx) {
      if (!ctx.isHtml) return;
      const WORDS = ['作出', '存在着', '予以'];
      let seen = 0;
      for (const n of visibleNodes(ctx)) {
        const hit = WORDS.find((w) => n.text.includes(w));
        if (!hit) continue;
        seen++;
        ctx.push(n.line, 'CN-06', `空壳动词「${hit}」：「${clip(n.text)}」——换成被它吃掉的那个实义动词`);
      }
      if (!seen) ctx.skip('CN-06', '页面里没有「作出」「存在着」「予以」');
    },
  },
];
