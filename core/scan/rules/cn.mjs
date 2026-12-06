/**
 * cn — 中文语病与标点规范（13 条静态检查）。
 *
 * 来源：《图书编辑校对实用手册》（第五版，黎洪波、利来友主编）上编第三章「语法规范」
 * 与第四章「标点符号用法规范」。这本书不是散文，是条款——它给的判据天生是
 * 「看一眼字面就能判」，所以这一组全部是 `detect: scanner`，不是 `judgment`。
 *
 * 共同前提：
 *   - 只判 HTML 的**可见文本节点**，不跨标签拼句子；`<code>/<pre>/<blockquote>/<q>/
 *     <textarea>/<script>/<style>/<template>/<samp>/<kbd>` 与注释整段跳过——示例、
 *     代码、引文里的写法不受界面文案规范约束。
 *   - 句界用「。！？」切；逗号不切，因为多数病句的病灶就在逗号两侧。
 *   - 只认字面共现，不判语义。「因为」和「因此」在同一句就是错的，不需要读懂它想说什么。
 *
 * 明确不判（列出来是为了让缺口可见，而不是假装覆盖）：
 *   - 词性误用、成分残缺里需要词典义类的那部分（书里 p71–72、p74–75）
 *   - 一面/多面的呼应（p76）：判它得先认出哪个词是一面性的
 *   - 歧义、杂糅（p79）：书里的例子不可字面化
 *   - 「该用逗号还是顿号、该用逗号还是分号」（p82–87 的大半）：并列词语与并列分句的界线
 *     要读懂句子，静态判不了——于是 PUNCT 这一组只收「字符级」的误用
 *   - 引号内外的句号位置（p90）：要判「这是整句引文还是局部引文」
 *   - 间隔号、连接号的人名与月日用法（p98–101）：界面文案里几乎不出现
 */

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

const sentences = (text) => text.split(/(?<=[。！？])/).map((s) => s.trim()).filter(Boolean);

const NUM = '[0-9一二三四五六七八九十百千万两几多数]';

export const rules = [
  // GRAM-01 「通过…，使…」缺主语。锚在句首，因此「系统通过缓存使用户更快」不会命中。
  {
    id: 'GRAM-01',
    run(ctx) {
      if (!ctx.isHtml) return;
      let seen = 0;
      for (const n of visibleNodes(ctx)) {
        for (const s of sentences(n.text)) {
          if (!/^(?:通过|经过|由于)[^，。！？]{1,30}，\s*(?:使|让)/.test(s)) continue;
          seen++;
          ctx.push(n.line, 'GRAM-01', `「${clip(s, 32)}」——介词短语开头吞掉了主语，删「使/让」或改写成主语`);
        }
      }
      if (!seen) ctx.skip('GRAM-01', '没有「通过/经过/由于…，使/让…」的句子');
    },
  },

  // GRAM-02 「因为」与「因此」共现。
  {
    id: 'GRAM-02',
    run(ctx) {
      if (!ctx.isHtml) return;
      let seen = 0;
      for (const n of visibleNodes(ctx)) {
        for (const s of sentences(n.text)) {
          if (!s.includes('因为') || !s.includes('因此')) continue;
          seen++;
          ctx.push(n.line, 'GRAM-02', `「${clip(s, 32)}」——「因为」配「所以」，「因此」配「由于」，两个因果词别叠用`);
        }
      }
      if (!seen) ctx.skip('GRAM-02', '同一句里没有「因为」与「因此」共现');
    },
  },

  // GRAM-03 「由于」与「所以」共现。
  {
    id: 'GRAM-03',
    run(ctx) {
      if (!ctx.isHtml) return;
      let seen = 0;
      for (const n of visibleNodes(ctx)) {
        for (const s of sentences(n.text)) {
          if (!s.includes('由于') || !s.includes('所以')) continue;
          seen++;
          ctx.push(n.line, 'GRAM-03', `「${clip(s, 32)}」——「由于」配「因此/因而」，配「所以」是错对`);
        }
      }
      if (!seen) ctx.skip('GRAM-03', '同一句里没有「由于」与「所以」共现');
    },
  },

  // GRAM-04 约数叠用：一个数字被两个约数标记修饰。
  {
    id: 'GRAM-04',
    run(ctx) {
      if (!ctx.isHtml) return;
      let seen = 0;
      const RE = new RegExp(`(?:约|大约|近|将近|逾)\\s*${NUM}+\\s*[^，。！？]{0,6}?(?:左右|上下|余|许|多)`, 'g');
      for (const n of visibleNodes(ctx)) {
        for (const m of n.text.matchAll(RE)) {
          seen++;
          ctx.push(n.line, 'GRAM-04', `约数叠用「${clip(m[0], 16)}」——一个数字只留一个约数词`);
        }
      }
      if (!seen) ctx.skip('GRAM-04', '没有约数叠用');
    },
  },

  // GRAM-05 数量词（或「各/其他」）后面再加「们」。
  {
    id: 'GRAM-05',
    run(ctx) {
      if (!ctx.isHtml) return;
      let seen = 0;
      const QTY = /(?:[0-9]+|[一二三四五六七八九十百千万几多数两]+)\s*(?:个|位|名|条|项|件|种|款|台|份|张|家|群|批|组|套|只|支|段)\s*[\u4e00-\u9fff]{1,3}们/;
      const MOD = /(?:各|其他|其它)\s*[\u4e00-\u9fff]{1,2}们/;
      for (const n of visibleNodes(ctx)) {
        const m = n.text.match(QTY) || n.text.match(MOD);
        if (!m) continue;
        seen++;
        ctx.push(n.line, 'GRAM-05', `「${clip(m[0], 16)}」——数量词已表复数，后面不再加「们」`);
      }
      if (!seen) ctx.skip('GRAM-05', '没有「数量词＋名词＋们」');
    },
  },

  // GRAM-06 表减少却用倍数。
  {
    id: 'GRAM-06',
    run(ctx) {
      if (!ctx.isHtml) return;
      let seen = 0;
      const RE = new RegExp(`(?:减少|降低|下降|缩短|减轻|节省|缩小|省了|省下)[^，。！？]{0,8}?${NUM}+\\s*倍`, 'g');
      for (const n of visibleNodes(ctx)) {
        for (const m of n.text.matchAll(RE)) {
          seen++;
          ctx.push(n.line, 'GRAM-06', `「${clip(m[0], 18)}」——减少用分数，不用倍数；倍数只说增加`);
        }
      }
      if (!seen) ctx.skip('GRAM-06', '没有「减少类动词＋倍数」');
    },
  },

  // GRAM-07 「二」直接修饰普通量词。序数、度量衡、固定词不算。
  {
    id: 'GRAM-07',
    run(ctx) {
      if (!ctx.isHtml) return;
      let seen = 0;
      const RE = /(^|[^第十零一二三四五六七八九十百千万\d])二(次|个|位|条|项|天|年|月|张|台|件|名|家|种|款|本|页|行)/g;
      const FIXED = ['二次元', '二等奖', '二手', '二者', '二维码', '二进制', '二战', '二维', '二胡', '二郎', '二项式'];
      for (const n of visibleNodes(ctx)) {
        for (const m of n.text.matchAll(RE)) {
          const start = m.index + m[1].length;
          const seg = n.text.slice(start, start + 3);
          if (FIXED.some((f) => seg.startsWith(f))) continue;
          seen++;
          ctx.push(n.line, 'GRAM-07', `「二${m[2]}」——说次数用「两」，说序数用「第二」`);
        }
      }
      if (!seen) ctx.skip('GRAM-07', '没有「二＋普通量词」');
    },
  },

  // PUNCT-01 联结词前误用顿号（p83）。
  {
    id: 'PUNCT-01',
    run(ctx) {
      if (!ctx.isHtml) return;
      let seen = 0;
      const RE = /、\s*(?:以及|并且|并(?![列排])|尤其是|特别是|还有|甚至)/g;
      for (const n of visibleNodes(ctx)) {
        for (const m of n.text.matchAll(RE)) {
          seen++;
          ctx.push(n.line, 'PUNCT-01', `「${clip(m[0], 12)}」——顿号是并列词语之间的停顿，联结词前用逗号`);
        }
      }
      if (!seen) ctx.skip('PUNCT-01', '没有「、以及/并/还有…」');
    },
  },

  // PUNCT-02 省略号前后不再加点号；也不与「等/等等/之类」并用（p97）。
  {
    id: 'PUNCT-02',
    run(ctx) {
      if (!ctx.isHtml) return;
      let seen = 0;
      for (const n of visibleNodes(ctx)) {
        const t = n.text;
        if (!t.includes('…')) continue;
        const after = t.match(/…+\s*[，。、；：]/);
        const before = t.match(/[，、；]\s*…+/);
        const deng = t.match(/…+\s*[^。！？\n]{0,8}?(?:等等|之类|等(?![待候级于同]))/);
        if (!after && !before && !deng) continue;
        seen++;
        const m = after || before || deng;
        ctx.push(n.line, 'PUNCT-02', `省略号旁又挂了点号或「等」：「${clip(m[0], 16)}」——省略号自己就是停顿`);
      }
      if (!seen) ctx.skip('PUNCT-02', '省略号没有与点号或「等」并用');
    },
  },

  // PUNCT-03 省略号要写六个点（p104）：单点「…」与英文「...」都不行。
  {
    id: 'PUNCT-03',
    run(ctx) {
      if (!ctx.isHtml) return;
      let seen = 0;
      for (const n of visibleNodes(ctx)) {
        const t = n.text;
        if (!/[\u4e00-\u9fff]/.test(t)) continue; // 只在中文语境里判，英文省略号不归中文规范管
        const dots = t.match(/\.{2,}/);
        const single = /(?<!…)…(?!…)/.test(t);
        if (!dots && !single) continue;
        seen++;
        ctx.push(n.line, 'PUNCT-03', dots ? `省略号写成了「${clip(dots[0], 8)}」——中文用六个点「……」` : '省略号只有一个点——中文用六个点「……」');
      }
      if (!seen) ctx.skip('PUNCT-03', '中文文本里没有单点或英文省略号');
    },
  },

  // PUNCT-04 数值范围用浪纹线或一字线，不用两字线破折号、也不用半字线连字符（p100–101）。
  {
    id: 'PUNCT-04',
    run(ctx) {
      if (!ctx.isHtml) return;
      let seen = 0;
      for (const n of visibleNodes(ctx)) {
        const t = n.text;
        const two = t.match(/[0-9]+\s*——\s*[0-9]+/);
        if (two) {
          seen++;
          ctx.push(n.line, 'PUNCT-04', `范围用了破折号「${clip(two[0], 12)}」——数值范围用「～」或「—」`);
        }
        // 日期先整段划掉：2024-01-05 里的两个连字符都不是范围
        const dates = [...t.matchAll(/\d{4}\s*-\s*\d{1,2}\s*-\s*\d{1,2}/g)].map((m) => [m.index, m.index + m[0].length]);
        for (const m of t.matchAll(/([0-9]+)\s*-\s*([0-9]+)/g)) {
          const i = m.index;
          if (dates.some(([a, b]) => i >= a && i < b)) continue;
          const before = t.slice(Math.max(0, i - 2), i);
          const after = t.slice(i + m[0].length, i + m[0].length + 2);
          if (/[A-Za-z]/.test(before) || /[A-Za-z]/.test(after)) continue; // 型号 CH-53D
          if (m[1].length >= 7 || m[2].length >= 7) continue; // 电话、长编号
          seen++;
          ctx.push(n.line, 'PUNCT-04', `范围用了半字线「${m[0]}」——数值范围用「～」或「—」`);
        }
      }
      if (!seen) ctx.skip('PUNCT-04', '没有数值范围误用连接号');
    },
  },

  // PUNCT-05 一个句子里不能出现两个冒号（p89）。
  {
    id: 'PUNCT-05',
    run(ctx) {
      if (!ctx.isHtml) return;
      let seen = 0;
      for (const n of visibleNodes(ctx)) {
        for (const s of sentences(n.text)) {
          const hits = [...s.matchAll(/：/g)].filter((m) => {
            const a = s[m.index - 1] || '';
            const b = s[m.index + 1] || '';
            return !(/[0-9]/.test(a) && /[0-9]/.test(b)); // 10：30 不算
          });
          if (hits.length < 2) continue;
          seen++;
          ctx.push(n.line, 'PUNCT-05', `一句里两个冒号：「${clip(s, 28)}」——第一层用句号断开`);
        }
      }
      if (!seen) ctx.skip('PUNCT-05', '没有一句里两个冒号');
    },
  },

  // PUNCT-06 问号与叹号并用时问号在前（p88）。
  {
    id: 'PUNCT-06',
    run(ctx) {
      if (!ctx.isHtml) return;
      let seen = 0;
      for (const n of visibleNodes(ctx)) {
        const m = n.text.match(/！\s*？/);
        if (!m) continue;
        seen++;
        ctx.push(n.line, 'PUNCT-06', '叹号在问号前面——写「？！」');
      }
      if (!seen) ctx.skip('PUNCT-06', '没有「！？」');
    },
  },
];
