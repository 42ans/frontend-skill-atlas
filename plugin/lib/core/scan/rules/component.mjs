/**
 * component — 表单与社交组件的可判定缺陷（17 条）。
 *
 * 共同前提：
 *   - 只判 HTML 源码里能落到**字面量**上的事实：属性、标签、可见文案、内联 <script> 正文。
 *     判据必须指向一个具体元素（`<input placeholder="…">`、`a[href][role=button]`、`order: 2`）。
 *   - 状态类判断（禁用 / 展开 / 选中）只读源码属性，不做运行期推断。
 *   - 脚本行为（USWDS-05 / USWDS-06）只看页面内联 `<script>`（ctx.script）；
 *     逻辑写在外链脚本里的一律 skip，不猜。
 *   - 每条规则先问「页面上有没有能被判的东西」（表单 / select / switch / tooltip / 发帖框 / 姓名框），
 *     没有就 ctx.skip 说清理由——宁可漏报，也不许拿「找不到证据」冒充「合规」。
 *
 * 明确不判：
 *   - 渲染后的视觉顺序与像素位置（USWDS-02 只判 CSS 里写没写重排声明，不判它是否生效）；
 *   - 模板字符串 / 框架编译产物里的节点（正则近似解析，配不上就放过）；
 *   - 运行期才注入的 aria-describedby、label、错误文案；
 *   - 意图层问题：这处回显该不该出现、这条消息算不算错误汇总，只按可命名的类名/角色取证据。
 *
 * 定位约定：
 *   - HTML 层命中用 `ctx.lineAt(index)`（index 取自等长的 ctx.masked）。
 *   - CSS 层命中拿不到对齐的行号，用 `ctx.lineOf(选择器)` 回查，查不到记 0（沿用 scan.mjs 的口径）。
 */

// ---------- 共享工具（只用 ctx 暴露的接口，不另写一套解析） ----------

const clip = (s, n = 14) => {
  const t = String(s).replace(/\s+/g, ' ').trim();
  return t.length > n ? `${t.slice(0, n)}…` : t;
};

// 遍历开标签：名字、属性串、在 ctx.masked 里的下标
function* eachTag(ctx) {
  const re = /<([a-zA-Z][\w:-]*)([^>]*)>/g;
  let m;
  while ((m = re.exec(ctx.masked))) yield { name: m[1].toLowerCase(), attrs: m[2] || '', index: m.index };
}

// name/id 切成词：分隔符与 camelCase 都切，否则 userName / user_name / user-name 只会中一个
const tokensOf = (s) => String(s)
  .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
  .toLowerCase()
  .split(/[^a-z0-9\u4e00-\u9fff]+/)
  .filter(Boolean);

// 某个元素的内部文本（只在按钮这类「文字即名字」的控件上用）
const innerTextAt = (ctx, name, index) => {
  const open = ctx.masked.indexOf('>', index);
  if (open < 0) return '';
  const close = ctx.masked.indexOf(`</${name}`, open);
  if (close < 0) return '';
  return ctx.txt(ctx.masked.slice(open + 1, close));
};

// label 的三种绑法：for=、包裹、以及控件自己的 aria-*
function labelRegistry(ctx) {
  const byFor = new Map();
  const byWrap = new Map();
  const wrapRanges = [];
  for (const m of ctx.masked.matchAll(/<label\b([^>]*)>([\s\S]*?)<\/label>/gi)) {
    const attrs = m[1] || '';
    const inner = m[2] || '';
    const text = ctx.txt(inner);
    const target = ctx.attr(attrs, 'for');
    if (target) byFor.set(target, text);
    if (/<(?:input|select|textarea)\b/i.test(inner)) {
      const idm = inner.match(/<(?:input|select|textarea)\b[^>]*\bid\s*=\s*["']([^"']+)["']/i);
      if (idm) byWrap.set(idm[1], text);
      wrapRanges.push({ start: m.index, end: m.index + m[0].length, text });
    }
  }
  return { byFor, byWrap, wrapRanges };
}

// 控件的可访问名：aria-label > aria-labelledby > label[for] > 包裹 label > 元素自身文本
function accessibleName(ctx, labs, attrs, index) {
  const aria = (ctx.attr(attrs, 'aria-label') || '').trim();
  if (aria) return aria;
  const by = ctx.attr(attrs, 'aria-labelledby');
  if (by) {
    const parts = by.split(/\s+/).filter(Boolean).map((id) => {
      for (const el of ctx.els(/./)) {
        if (ctx.attr(el.attrs, 'id') === id) return ctx.txt(ctx.masked.slice(el.innerStart, el.innerEnd));
      }
      return '';
    }).filter(Boolean);
    if (parts.length) return parts.join(' ');
  }
  const id = ctx.attr(attrs, 'id');
  if (id && labs.byFor.has(id)) return labs.byFor.get(id);
  if (id && labs.byWrap.has(id)) return labs.byWrap.get(id);
  for (const w of labs.wrapRanges) if (index > w.start && index < w.end) return w.text;
  return '';
}

// 用文本里的一行反查行号（内联脚本片段没有可对齐的源码下标）
const lineInText = (ctx, re) => {
  const lines = ctx.text.split(/\r?\n/);
  const i = lines.findIndex((l) => re.test(l));
  return i >= 0 ? i + 1 : 0;
};

const cssLine = (ctx, sel) => ctx.lineOf(sel) || ctx.lineOf(String(sel).split(/\s+/).pop()) || 0;

const isTextEntry = (name, type) => name === 'textarea'
  || (name === 'input' && ['', 'text', 'email', 'search', 'tel', 'url', 'password', 'number'].includes(type));

// ---------- 规则 ----------

export const rules = [
  // FLUENT-35 工具提示要挂到目标元素上。
  // 判据：带 id 的 tooltip（role="tooltip" 或 class 含 tooltip）没有被任何 aria-describedby 引用。
  // 不判：没有 id 的提示（无 id 就无从谈「引用」，那条要人看结构）；title 属性算不算工具提示，原子未表态。
  // 典型误报：触发器自己 class 含 tooltip-trigger 时会被当成提示面——按类名后缀排除掉了。
  {
    id: 'FLUENT-35',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('FLUENT-35', '只判 HTML');
      const described = new Set();
      for (const m of ctx.masked.matchAll(/aria-describedby\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)) {
        for (const id of (m[1] ?? m[2] ?? m[3] ?? '').split(/\s+/).filter(Boolean)) described.add(id);
      }
      let withId = 0;
      for (const t of eachTag(ctx)) {
        const cls = ctx.attr(t.attrs, 'class') || '';
        const isTip = ctx.hasRole(t.attrs, 'tooltip') || /tooltip/i.test(cls);
        if (!isTip) continue;
        // 触发器本身常带 tooltip-trigger / tooltipAnchor 之类的类名，它不是提示面
        if (/tooltip[-_]?(?:trigger|anchor|target|toggle|host|button|icon)/i.test(cls)) continue;
        const id = ctx.attr(t.attrs, 'id');
        if (!id) continue;
        withId++;
        if (described.has(id)) continue;
        const how = ctx.hasRole(t.attrs, 'tooltip') ? 'role="tooltip"' : `class="${clip(cls, 12)}"`;
        ctx.push(ctx.lineAt(t.index), 'FLUENT-35', `#${id}（${how}）没被任何 aria-describedby 引用：读屏念不到这段说明`);
      }
      if (!withId) ctx.skip('FLUENT-35', '页面里没有带 id 的 tooltip（role="tooltip" 或 class 含 tooltip），不判');
    },
  },

  // FLUENT-39 开关标签不要写成问句。
  // 判据：role="switch" 控件的标签文本以 ？/? 结尾。
  // 只判能取到标签文本的开关；取不到（无 label、无 aria-label）的交给 IDP-05 / IDP-16，这里不猜。
  {
    id: 'FLUENT-39',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('FLUENT-39', '只判 HTML');
      const labs = labelRegistry(ctx);
      let switches = 0;
      let named = 0;
      for (const t of eachTag(ctx)) {
        if (!ctx.hasRole(t.attrs, 'switch')) continue;
        switches++;
        let label = accessibleName(ctx, labs, t.attrs, t.index);
        if (!label && (t.name === 'button' || t.name === 'a')) label = innerTextAt(ctx, t.name, t.index);
        if (!label) continue;
        named++;
        if (!/[？?]\s*$/.test(label.trim())) continue;
        ctx.push(ctx.lineAt(t.index), 'FLUENT-39', `开关标签「${clip(label, 16)}」以问号结尾：是与否交给开关状态，标签用陈述短语`);
      }
      if (!switches) ctx.skip('FLUENT-39', '页面没有 role="switch" 控件，不判');
      else if (!named) ctx.skip('FLUENT-39', '有 role="switch" 但取不到标签文本，不猜');
    },
  },

  // FORM-04 有界输入用有界控件。
  // 判据：数量/年龄/人数类字段（name/id 的某个词是 qty/quantity/count/age，或含 数量/人数/年龄）
  //       是 type="text"，且没有 min / max / pattern / list。
  // 不判：type="number|range" 或 select（已经是有界控件）；合法值无法穷举的自由文本（原子边界里写明不冲突）。
  {
    id: 'FORM-04',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('FORM-04', '只判 HTML');
      const KEYS = new Set(['qty', 'quantity', 'count', 'age']);
      const boundedKey = (s) => tokensOf(s).some((tk) => KEYS.has(tk)) || /数量|人数|年龄/.test(String(s));
      let matched = 0;
      for (const t of eachTag(ctx)) {
        if (t.name !== 'input') continue;
        const type = (ctx.attr(t.attrs, 'type') || 'text').toLowerCase();
        if (type !== 'text' && type !== 'search') continue;
        const id = ctx.attr(t.attrs, 'id') || '';
        const name = ctx.attr(t.attrs, 'name') || '';
        if (!boundedKey(`${name} ${id}`)) continue;
        matched++;
        if (ctx.hasAttr(t.attrs, 'min') || ctx.hasAttr(t.attrs, 'max')
          || ctx.hasAttr(t.attrs, 'pattern') || ctx.hasAttr(t.attrs, 'list')) continue;
        const head = id ? `#${id}` : name ? `[name="${name}"]` : '<input>';
        ctx.push(ctx.lineAt(t.index), 'FORM-04', `${head} 是数量/年龄类文本框却 type="text"：没有 min/max/pattern/list，越界值拦不住`);
      }
      if (!matched) ctx.skip('FORM-04', '页面没有数量/年龄类文本框（name/id 里没有 qty/count/age/数量/人数），不判');
    },
  },

  // IDP-17 / FORM-07 placeholder 不能当标签（同一处缺陷，一次检查两个 ID）。
  // 判据：带 placeholder 的文本类输入，既没有 aria-label/aria-labelledby，也没有 label[for] 或包裹 label。
  // 两个 ID 的消息互相点名（FORM-07 里注明「同 IDP-17」），方便去重时并成一条。
  // 不判：placeholder 只放格式示例且已有 label 的（正例）；type 为 checkbox/radio/file 等无 placeholder 语义的控件。
  {
    id: 'IDP-17',
    run(ctx) { placeholderLabel(ctx, new Set(['IDP-17'])); },
  },
  {
    id: 'FORM-07',
    run(ctx) { placeholderLabel(ctx, new Set(['FORM-07'])); },
  },

  // FORM-08 必填项要标出来。
  // 判据：页面有 required / aria-required="true" 字段，整页可见文本里却没有任何必填标记（* / ＊ / 必填 / required）。
  // 不判：只有占位符或颜色表示必填的实现（颜色标记是 FORM-17 的事，且静态判不了「哪种颜色算标记」）。
  {
    id: 'FORM-08',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('FORM-08', '只判 HTML');
      if (![...ctx.els(/^form$/)].length) return ctx.skip('FORM-08', '页面没有 <form>，不判');
      const required = [];
      for (const t of eachTag(ctx)) {
        if (!['input', 'select', 'textarea'].includes(t.name)) continue;
        if (!ctx.hasAttr(t.attrs, 'required') && (ctx.attr(t.attrs, 'aria-required') || '').toLowerCase() !== 'true') continue;
        required.push(t);
      }
      if (!required.length) return ctx.skip('FORM-08', '页面没有 required / aria-required 字段，不判');
      if (/[*＊]/.test(ctx.visible) || /必填|required/i.test(ctx.visible)) return;
      ctx.push(ctx.lineAt(required[0].index), 'FORM-08', `表单有 ${required.length} 个 required 字段，整页却没有「*」或「必填」标记：用户看不出哪些能跳过`);
    },
  },

  // IDP-15 会跳转的链接别标成按钮。
  // 判据：a[href] 上写了 role="button"。只看这一个组合，不判断外观像不像按钮。
  {
    id: 'IDP-15',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('IDP-15', '只判 HTML');
      let anchors = 0;
      for (const t of eachTag(ctx)) {
        if (t.name !== 'a' || !ctx.hasAttr(t.attrs, 'href')) continue;
        anchors++;
        if (!ctx.hasRole(t.attrs, 'button')) continue;
        ctx.push(ctx.lineAt(t.index), 'IDP-15', `<a href="${clip(ctx.attr(t.attrs, 'href') || '', 14)}" role="button">：会跳转却念成「按钮」，去掉 role`);
      }
      if (!anchors) ctx.skip('IDP-15', '页面没有 a[href]，不判');
    },
  },

  // IDP-18 错误提示放在提交按钮上方。
  // 判据：错误汇总（class/id 含 error / errors / error-summary，或表单内的 role="alert"）排在表单第一个输入框之前。
  // 不判：逐字段的错误说明（那本来就该贴着字段）；动态生成的错误文案（源码里只有空壳）。
  // 典型误报：页面顶部常驻的 success/alert 条若类名含 alert 且排在表单前面，会被算成错误汇总——
  // 所以表单之外的 alert 只有在 class/id 同时带 error/summary/错误 时才算证据。
  {
    id: 'IDP-18',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('IDP-18', '只判 HTML');
      const form = [...ctx.els(/^form$/)][0];
      if (!form) return ctx.skip('IDP-18', '页面没有 <form>，不判');
      let firstInput = null;
      for (const t of eachTag(ctx)) {
        if (t.index <= form.innerStart || t.index >= form.innerEnd) continue;
        if (!['input', 'select', 'textarea'].includes(t.name)) continue;
        const type = (ctx.attr(t.attrs, 'type') || '').toLowerCase();
        if (t.name === 'input' && ['hidden', 'submit', 'reset', 'button', 'image'].includes(type)) continue;
        firstInput = t;
        break;
      }
      if (!firstInput) return ctx.skip('IDP-18', '表单里没有输入框，不判');
      let summary = null;
      for (const t of eachTag(ctx)) {
        const cls = ctx.attr(t.attrs, 'class') || '';
        const id = ctx.attr(t.attrs, 'id') || '';
        const role = (ctx.attr(t.attrs, 'role') || '').toLowerCase();
        const key = `${cls} ${id}`;
        const inForm = t.index > form.innerStart && t.index < form.innerEnd;
        const isSummary = /error[-_]?summary|errors?\b|错误|invalid/i.test(key)
          || ((/alert/i.test(key) || role === 'alert') && inForm);
        if (!isSummary) continue;
        if (t.index >= firstInput.index) continue;
        summary = t;
        break;
      }
      if (!summary) return ctx.skip('IDP-18', '页面没有排在第一个输入框之前的 error-summary / alert 区，不判');
      const smId = ctx.attr(summary.attrs, 'id') || ctx.attr(summary.attrs, 'class') || '';
      const inId = ctx.attr(firstInput.attrs, 'id');
      ctx.push(ctx.lineAt(summary.index), 'IDP-18', `错误汇总 ${clip(smId, 14)} 排在第一个输入框${inId ? ` #${inId}` : ''} 之前：用户还停在底部按钮，看不到它`);
    },
  },

  // IDP-20 菜单要紧跟在按钮后面。
  // 判据：带 aria-controls 的触发器，其面板的起始位置 ≥1500 字符，或跨出了触发器所在容器
  //       （<header>/<main>/<section>/<form>）的边界。
  // 不判：视觉位置（CSS 可以把面板挪走，源码位置才算数）；没有 aria-controls 的披露控件；
  //       role="tab" 的页签——页签面板按惯例就放在别处（role="tabpanel" + aria-labelledby 自成一套），
  //       把它算成「菜单离按钮太远」是拿错模式套人。
  // 典型误报：被控面板由脚本搬到 body 末尾、但源码里仍在按钮旁边（本轮只看源码）。
  {
    id: 'IDP-20',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('IDP-20', '只判 HTML');
      const triggers = [];
      for (const t of eachTag(ctx)) {
        const c = ctx.attr(t.attrs, 'aria-controls');
        if (!c) continue;
        if (ctx.hasRole(t.attrs, 'tab')) continue;
        triggers.push({ t, ids: c.split(/\s+/).filter(Boolean) });
      }
      if (!triggers.length) return ctx.skip('IDP-20', '页面没有 aria-controls，不判');
      const idIndex = new Map();
      for (const t of eachTag(ctx)) {
        const id = ctx.attr(t.attrs, 'id');
        if (id && !idIndex.has(id)) idIndex.set(id, t);
      }
      const containers = [...ctx.els(/^(?:header|main|section|form)$/)];
      let judged = 0;
      for (const { t, ids } of triggers) {
        for (const id of ids) {
          const panel = idIndex.get(id);
          if (!panel) continue;
          judged++;
          const dist = Math.abs(panel.index - t.index);
          const outer = containers
            .filter((c) => t.index > c.innerStart && t.index < c.innerEnd)
            .sort((a, b) => (a.innerEnd - a.innerStart) - (b.innerEnd - b.innerStart))[0];
          const outside = outer ? (panel.index < outer.innerStart || panel.index > outer.innerEnd) : false;
          if (dist < 1500 && !outside) continue;
          const why = outside ? `在 <${outer.name}> 之外` : `相距 ${dist} 字符`;
          ctx.push(ctx.lineAt(t.index), 'IDP-20', `aria-controls="${clip(id, 12)}" 的面板${why}：菜单没紧跟按钮，Tab 后难找`);
        }
      }
      if (!judged) ctx.skip('IDP-20', '有 aria-controls 但页面上找不到对应 id 的面板，不猜');
    },
  },

  // SOC-03 署名回显只给名字和头像。
  // 判据：页面上有发帖框（textarea / contenteditable / role="textbox" / class 含 composer），
  //       且某个元素自己的文本里同时出现「·」与「N 岁」——即「张三 · 28 岁 · 上海」这类回显。
  // 不判：只写名字和头像的回显（正例）；年龄写在公开资料页而不是发帖框旁的。
  // 典型误报：活动页、人员表里本来就有「张三 · 28 岁」这类行；只要同页还有发帖框，就可能被算进来。
  {
    id: 'SOC-03',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('SOC-03', '只判 HTML');
      const composer = [...eachTag(ctx)].some((t) => t.name === 'textarea'
        || ctx.hasAttr(t.attrs, 'contenteditable')
        || ctx.hasRole(t.attrs, 'textbox')
        || /(?:^|[\s_-])(?:composer|compose|editor|post-box|reply-box)(?:$|[\s_-])/i.test(ctx.attr(t.attrs, 'class') || ''));
      if (!composer) return ctx.skip('SOC-03', '页面没有发帖框（textarea / contenteditable / role="textbox"），不判署名回显');
      const echoes = [];
      for (const el of ctx.els(/./)) {
        const text = ctx.txt(ctx.masked.slice(el.innerStart, el.innerEnd));
        if (!text || text.length > 120) continue;
        if (!/[·•‧・]/.test(text) || !/\d{1,2}\s*岁/.test(text)) continue;
        echoes.push({ el, text });
      }
      // 外层容器往往也含同一段文本：取最短的那一个（最具体），一处缺陷只报一次
      echoes.sort((a, b) => a.text.length - b.text.length);
      const hit = echoes[0];
      if (!hit) return;
      ctx.push(ctx.lineAt(hit.el.index), 'SOC-03', `署名回显「${clip(hit.text, 20)}」带上了年龄与地点：只该显示展示名与头像`);
    },
  },

  // SOC-05 每条内容身边都有举报入口。
  // 判据：内容条目（class 的某个词是 post/comment/reply/item/article 的 article/div/li/section）≥2 个，
  //       而举报入口（可交互元素的文本或 aria-label 含 举报/report/flag）少于条目数。
  // 不判：入口藏在「⋯」菜单里、由脚本按需渲染的（源码里没有）；只有后台风控、没有前台入口的算命中。
  // 典型误报：导航或商品列表用了 item 类名、页面又只有一个举报链接时会被算成条目。
  {
    id: 'SOC-05',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('SOC-05', '只判 HTML');
      const ITEM = /(?:^|\s)(?:post|comment|reply|item|article)(?:[\s-]|$)/i;
      const cands = [];
      for (const tag of ['article', 'div', 'li', 'section']) {
        for (const el of ctx.els(tag)) {
          if (!ITEM.test(ctx.attr(el.attrs, 'class') || '')) continue;
          cands.push({ ...el, tag });
        }
      }
      cands.sort((a, b) => a.index - b.index);
      // 去掉被另一个条目整段包住的（<article class="post"><div class="post-body">…）
      const items = cands.filter((c) => !cands.some((o) => o !== c && o.index < c.index && o.innerEnd >= c.innerEnd));
      if (items.length < 2) return ctx.skip('SOC-05', '页面上可识别的帖子/评论条目少于 2 个，不判');
      const REPORT = /举报|report|flag/i;
      // 举报弹窗里的「提交举报 / 关闭举报窗口」不是逐条入口，别把它们算成覆盖了多条内容
      const dialogs = [...ctx.els(/^dialog$/)];
      const inDialog = (i) => dialogs.some((d) => i > d.innerStart && i < d.innerEnd);
      let reports = 0;
      for (const t of eachTag(ctx)) {
        const interactive = ['a', 'button', 'summary'].includes(t.name)
          || ctx.hasRole(t.attrs, 'button') || ctx.hasRole(t.attrs, 'menuitem');
        if (!interactive) continue;
        if (inDialog(t.index)) continue;
        const label = ctx.attr(t.attrs, 'aria-label') || ctx.attr(t.attrs, 'title') || innerTextAt(ctx, t.name, t.index);
        if (/关闭|取消|close|cancel|dismiss/i.test(label)) continue;
        if (REPORT.test(label)) reports++;
      }
      if (reports >= items.length) return;
      ctx.push(ctx.lineAt(items[0].index), 'SOC-05', `页面有 ${items.length} 个内容条目，举报入口只有 ${reports} 个：其余条目没有地方交给版主`);
    },
  },

  // USWDS-01 必填符号要配一句图例。
  // 判据：label 文本里有 * / ＊，而标签之外的可见文本里没有一句说明（「* 为必填」「标有 * 的…」「星号」）。
  // 不判：不用星号标必填的实现（那是 FORM-08 的射程）；单个字段的表单（USWDS 原文列为例外）。
  // 典型误报：把图例写在 label 里（本身就少见）或纯图标星号（::before 生成，源码里没有）。
  {
    id: 'USWDS-01',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('USWDS-01', '只判 HTML');
      const stars = [];
      for (const m of ctx.masked.matchAll(/<label\b([^>]*)>([\s\S]*?)<\/label>/gi)) {
        const text = ctx.txt(m[2] || '');
        if (/[*＊]/.test(text)) stars.push({ index: m.index, text });
      }
      if (!stars.length) return ctx.skip('USWDS-01', '标签里没有用星号标必填，不判');
      const withoutLabels = ctx.masked.replace(/<label\b[^>]*>[\s\S]*?<\/label>/gi, ' ');
      const legend = ctx.txt(withoutLabels);
      const ok = /[*＊][^。；\n]{0,30}(?:必填|required)|(?:必填|required)[^。；\n]{0,30}[*＊]|星号[^。；\n]{0,20}(?:必填|required)|(?:全部|所有)(?:字段|项)?[^。；\n]{0,8}必填/i.test(legend);
      if (ok) return;
      ctx.push(ctx.lineAt(stars[0].index), 'USWDS-01', `标签「${clip(stars[0].text, 16)}」用星号标必填，页面却没有一句说明星号含义的图例`);
    },
  },

  // USWDS-02 表单顺序由 DOM 决定。
  // 判据：CSS 里对表单相关选择器写了 order / flex-direction:*-reverse / grid-area 这类重排视觉顺序的声明。
  // 作用域：选择器要落在表单上（选择器里有 form/field/input/label/select/… 这类词，或它的类名出现在 <form> 内部），
  //         所以 `.row { order: 2 }` 这种普通栅格不会被报。
  // 不判：`grid-row/-column` 的 span / 1 / -1（那是铺满一行的尺寸声明，不是换位置）；
  //       重排声明写了但没生效（媒体查询、被覆盖）的情况；纯装饰元素。
  {
    id: 'USWDS-02',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('USWDS-02', '只判 HTML 里的表单样式');
      const forms = [...ctx.els(/^form$/)];
      if (!forms.length) return ctx.skip('USWDS-02', '页面没有 <form>，不判表单视觉顺序');
      const FORMISH = /form|field|input|label|select|textarea|submit|question|address|contact|phone|姓名|地址/i;
      const decls = ctx.decl((p, v) => (p === 'order' && !/^\s*0\s*$/i.test(v))
        || (p === 'grid-area' && !/^\s*auto\s*$/i.test(v))
        || (p === 'flex-direction' && /reverse/i.test(v)));
      if (!decls.length) return ctx.skip('USWDS-02', '样式里没有 order / *-reverse / grid-area 这类重排声明，不判');
      let hit = 0;
      for (const d of decls) {
        const tokens = [...d.sel.matchAll(/[.#]([\w-]+)/g)].map((m) => m[1]);
        const inForm = tokens.some((tk) => {
          const esc = tk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const re = new RegExp(`(?:id|class)\\s*=\\s*["'][^"']*${esc}`, 'i');
          return forms.some((f) => re.test(ctx.masked.slice(f.innerStart, f.innerEnd)));
        });
        if (!inForm && !FORMISH.test(d.sel)) continue;
        hit++;
        ctx.push(cssLine(ctx, d.sel), 'USWDS-02', `${d.sel}: ${d.prop}: ${d.value} 把控件挪出 DOM 顺序，读屏按源码念`);
      }
      if (!hit) ctx.skip('USWDS-02', '样式里有重排声明，但没有一条落在表单容器上，不判');
    },
  },

  // USWDS-03 带分段的号码别拆成多个框。
  // 判据：name/id 里带 phone/tel/ssn/card 的输入框，去掉尾部段词（area/middle/last/1/2/3）后同前缀 ≥2 个；
  //       或 label 文本是「区号/前三位/中间三位/最后四位」这类分段词且 ≥2 处。
  // 不判：日期拆成月/日/年（USWDS-07 反而要求拆）、验证码逐位输入。
  {
    id: 'USWDS-03',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('USWDS-03', '只判 HTML');
      const isNumberField = (s) => tokensOf(s).some((tk) => /^(?:phone|tel|ssn|card)/.test(tk));
      const SEG = /(?:^|[-_ ])(?:area|prefix|exchange|middle|last|first|line|part|seg|npa|nxx)\d*$/i;
      const groups = new Map();
      for (const t of eachTag(ctx)) {
        if (t.name !== 'input') continue;
        const raw = ctx.attr(t.attrs, 'name') || ctx.attr(t.attrs, 'id') || '';
        if (!raw || !isNumberField(raw)) continue;
        let prefix = raw.replace(SEG, '').replace(/[-_ ]?\d+$/, '').replace(/[-_ ]+$/, '');
        if (!prefix) prefix = raw;
        if (!groups.has(prefix)) groups.set(prefix, []);
        groups.get(prefix).push(t);
      }
      let hit = 0;
      for (const [prefix, list] of groups) {
        if (list.length < 2) continue;
        hit++;
        const names = list.slice(0, 3).map((t) => ctx.attr(t.attrs, 'name') || ctx.attr(t.attrs, 'id') || '');
        ctx.push(ctx.lineAt(list[0].index), 'USWDS-03', `同一串号码被拆成 ${list.length} 个框（${names.join(' / ')}）：每段的小标签对读屏没有意义`);
      }
      // 分段词当 label：≥2 处才算「拆框」，只有一处可能只是某一栏的说明
      const segLabels = [];
      for (const m of ctx.masked.matchAll(/<label\b([^>]*)>([\s\S]*?)<\/label>/gi)) {
        const text = ctx.txt(m[2] || '');
        if (/区号|前三位|后三位|中间三位|最后四位|末四位|前四位|交换号/.test(text)) segLabels.push({ index: m.index, text });
      }
      if (!hit && segLabels.length >= 2) {
        hit++;
        ctx.push(ctx.lineAt(segLabels[0].index), 'USWDS-03', `号码被拆成 ${segLabels.length} 段（${segLabels.slice(0, 3).map((s) => clip(s.text, 5)).join(' / ')}）：分段标签对读屏没有意义`);
      }
      if (!hit) ctx.skip('USWDS-03', '页面没有 phone/tel/ssn/card 类号码框，也没有分段词标签，不判');
    },
  },

  // USWDS-04 下拉的标签不能被默认项顶替。
  // 判据：select 没有可见标签（label[for] / 包裹 label / aria-label / aria-labelledby），
  //       首项是「请选择 / Select / -」这类占位项。
  // 不判：没有标签也没有占位项的下拉（那是 IDP-16 的射程，本条只管「拿默认项冒充标签」）。
  {
    id: 'USWDS-04',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('USWDS-04', '只判 HTML');
      const selects = [...ctx.els(/^select$/)];
      if (!selects.length) return ctx.skip('USWDS-04', '页面没有 <select>，不判');
      const labs = labelRegistry(ctx);
      for (const s of selects) {
        if (accessibleName(ctx, labs, s.attrs, s.index)) continue;
        const inner = ctx.masked.slice(s.innerStart, s.innerEnd);
        const first = /<option\b([^>]*)>([\s\S]*?)<\/option>/i.exec(inner);
        const text = first ? ctx.txt(first[2]) : '';
        const isPlaceholder = /^[\s-—–]*?(?:请选择|请选取|选择|select|choose|please|pick)/i.test(text.trim())
          || /^[-—–\s]+$/.test(text);
        if (!isPlaceholder) continue;
        const id = ctx.attr(s.attrs, 'id');
        ctx.push(ctx.lineAt(s.index), 'USWDS-04', `<select${id ? ` id="${id}"` : ''}> 没有可见 label，只靠首项「${clip(text, 8)}」当标签`);
      }
    },
  },

  // USWDS-05 选择不该顺手提交表单。
  // 判据（只读内联 <script> 与事件属性）：onchange/oninput 属性里出现 submit() 或 location.href=；
  //       内联脚本里 addEventListener('change') 或 .onchange= 的处理体里直接 submit() / location.href=。
  // 外链脚本一律 skip：看不到就不算「没有」。
  {
    id: 'USWDS-05',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('USWDS-05', '只判 HTML');
      const SUBMIT_CALL = /\.submit\s*\(|submit\s*\(\s*\)|location\s*\.\s*href\s*=|window\s*\.\s*location|location\s*=\s*(?:location|['"])/i;
      let hits = 0;
      for (const t of eachTag(ctx)) {
        const handler = ctx.attr(t.attrs, 'onchange') ?? ctx.attr(t.attrs, 'oninput');
        if (!handler) continue;
        if (!SUBMIT_CALL.test(handler)) continue;
        hits++;
        ctx.push(ctx.lineAt(t.index), 'USWDS-05', `<${t.name} onchange="${clip(handler, 24)}">：选中即提交/跳转，读屏还没念完就被打断`);
      }
      const script = ctx.script;
      if (script) {
        for (const m of script.matchAll(/addEventListener\s*\(\s*['"]change['"]|\.onchange\s*=/gi)) {
          const seg = script.slice(m.index, m.index + 400);
          if (!SUBMIT_CALL.test(seg)) continue;
          hits++;
          ctx.push(lineInText(ctx, /addEventListener\s*\(\s*['"]change['"]|\.onchange\s*=/), 'USWDS-05', '内联脚本在 change 事件里直接 submit()/跳转：选中一项整页就换，读屏被打断');
          break;
        }
      }
      if (hits) return;
      if (!script && /<script\b[^>]*\bsrc\s*=/i.test(ctx.text)) {
        return ctx.skip('USWDS-05', '页面的事件逻辑在外链脚本里，静态看不到，不判');
      }
      if (!script && ![...ctx.els(/^select$/)].length) {
        return ctx.skip('USWDS-05', '页面没有 <select>，也没有内联 change 处理，不判');
      }
    },
  },

  // USWDS-06 别替用户改姓名的大小写。
  // 判据：姓名类字段（name/id 里有 name 词，或含 姓名/名字）——
  //       (1) 样式里 text-transform: capitalize/uppercase 落在它身上；
  //       (2) 内联脚本里有 .toUpperCase()/.toLowerCase() 作用在它的 id 上。
  // 不判：外链脚本里的规范化；后端 .title()（源码里看不到）；去首尾空格（原子边界里写明清洗仍然合理）。
  {
    id: 'USWDS-06',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('USWDS-06', '只判 HTML');
      const NAME_TOKEN = /^(?:first|last|sur|full|user|display|real|given|family)?name$/;
      const fields = [];
      for (const t of eachTag(ctx)) {
        if (!['input', 'select', 'textarea'].includes(t.name)) continue;
        const raw = `${ctx.attr(t.attrs, 'name') || ''} ${ctx.attr(t.attrs, 'id') || ''}`;
        if (!tokensOf(raw).some((tk) => NAME_TOKEN.test(tk)) && !/姓名|名字/.test(raw)) continue;
        fields.push({ t, id: ctx.attr(t.attrs, 'id') || '', cls: ctx.attr(t.attrs, 'class') || '' });
      }
      if (!fields.length) return ctx.skip('USWDS-06', '页面没有姓名类字段（name/id 里没有 name/姓名/名字），不判');
      let hits = 0;
      const tt = ctx.decl((p, v) => p === 'text-transform' && /^\s*(?:capitalize|uppercase)\b/i.test(v));
      for (const d of tt) {
        const selTokens = [...d.sel.matchAll(/[.#]([\w-]+)/g)].map((m) => m[1].toLowerCase());
        const touches = selTokens.some((tk) => fields.some((f) => tokensOf(f.cls).includes(tk) || f.id.toLowerCase() === tk))
          || /(?:^|[^a-z])(?:name|姓名|名字)/i.test(d.sel);
        if (!touches) continue;
        hits++;
        ctx.push(cssLine(ctx, d.sel), 'USWDS-06', `${d.sel}: ${d.prop}: ${d.value} 会替用户改姓名大小写`);
      }
      if (ctx.script) {
        for (const f of fields) {
          if (!f.id) continue;
          const esc = f.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          if (!new RegExp(`${esc}[\\s\\S]{0,140}?\\.to(?:Upper|Lower)Case\\s*\\(`, 'i').test(ctx.script)) continue;
          hits++;
          ctx.push(ctx.lineAt(f.t.index), 'USWDS-06', `#${f.id} 被脚本强制改写大小写：McNamara 会变成 MCNAMARA`);
        }
      }
      if (hits) return;
      if (!ctx.script && /<script\b[^>]*\bsrc\s*=/i.test(ctx.text)) {
        ctx.skip('USWDS-06', '页面的事件逻辑在外链脚本里，静态看不到姓名字段有没有被改写');
      }
    },
  },
];

// IDP-17 / FORM-07 共用的检查：placeholder 当标签。
// `ids` 决定这一次要 push 哪几个 ID（两条规则各跑一遍，谁也不能替另一条出声）。
function placeholderLabel(ctx, ids) {
  if (!ctx.isHtml) {
    for (const id of ids) ctx.skip(id, '只判 HTML');
    return;
  }
  const labs = labelRegistry(ctx);
  let withPlaceholder = 0;
  for (const t of eachTag(ctx)) {
    if (t.name !== 'input' && t.name !== 'textarea') continue;
    const ph = ctx.attr(t.attrs, 'placeholder');
    if (ph === null || !ph.trim()) continue;
    if (t.name === 'input' && !isTextEntry('input', (ctx.attr(t.attrs, 'type') || '').toLowerCase())) continue;
    withPlaceholder++;
    if (accessibleName(ctx, labs, t.attrs, t.index)) continue;
    const id = ctx.attr(t.attrs, 'id');
    const what = id ? `#${id}` : `<${t.name}>`;
    const line = ctx.lineAt(t.index);
    if (ids.has('IDP-17')) {
      ctx.push(line, 'IDP-17', `${what} 只有 placeholder="${clip(ph, 8)}"：没有 label，一输入就没了标识`);
    }
    if (ids.has('FORM-07')) {
      ctx.push(line, 'FORM-07', `同 IDP-17：${what} 拿 placeholder="${clip(ph, 8)}" 当标签`);
    }
  }
  if (!withPlaceholder) {
    for (const id of ids) ctx.skip(id, '页面没有带 placeholder 的文本输入框，不判');
  }
}
