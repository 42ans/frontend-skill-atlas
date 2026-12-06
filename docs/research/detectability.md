# 可检测性判定（81 条）

2026-11-14。清单来源：`atlas/**` 里 `detect: scanner` 的 113 条减去 `tools/scan.mjs` 已实现的 32 条。
逐条判定之后，**没有一条留在「声明了但没人判」的悬空状态**：要么变成真检查，要么改成它实际是的那一档。

| 方式 | 条数 | 落到哪 |
| --- | --- | --- |
| T1 静态可判 | 70 | `tools/scan/rules/*.mjs`，`scan.mjs` 跑 |
| T2 要渲染 | 7 | `tools/render-check.mjs`，headless Chrome 里量 |
| T3 只能人看 | 4 | `detect` 改成 `judgment`，理由写进原子的「证据与边界」 |

## 三档的边界

- **T1** = 只看源码就能判「做了没做」。判据必须能落到一个具体的字面量上
  （`tabindex="3"`、`role="button"`、`placeholder` 没有 label）。
  凡是需要「量一下」的，一律不算 T1——那会把猜测混进结论。
- **T2** = 需要真实布局：尺寸、行盒、位置、时序。能自动量的用 headless Chrome 注入探针，
  探针量完把结果回传（`--dump-dom` 在 Chrome 157 上已失效，见 `tools/render-check.mjs` 头注释）；
  **量不了的不硬量——按原子的「体征」逐条判（符合 / 不符合 / 判不了）**。
- **T3** = 需要语境或意图（这段文案是不是在夸用户、这个页面该不该缩进）。
  这类改成 `judgment`，并在原子里写清「判的是哪一处、什么算做到了」。

## 三档是「谁来判」，不是「机器覆盖率」

这个库是知识 & 技能库，不是替上层 LLM 跑验收的驱动器。判定方式的分工是（2026-11-27 改口径：不再有「人」这一档）：

| 档 | 谁判 | 库负责提供什么 |
| --- | --- | --- |
| `scanner` | 机器 | 一条真检查：它说命中就真的违反了 |
| `render` | 机器（7 条探针）或判读者（115 条按体征） | 探针量数值，体征给可核的观察项 |
| `judgment` | 判读者按体征判 | 语境前提 + 该看哪一处 + 什么算做到 |

**不把「没写探针」记成欠账。** 判据要是能在源码或盒子里便宜地算准，就写成检查；
算不准或代价不成比例（要驱动状态、要模拟字体迟到、要判「高亮面积算不算一成」），
就**写成可判的体征**——写清看什么、什么算过。判不了不是转交给人，而是二分：
**不适用**（这一屏没有这个对象）记 N/A；**体征不可观察**记原子缺陷，改体征或降 `confidence`。
一条判不准的检查比没有检查更坏：它给出假清白。

**更靠前的一条（2026-11-14 裁定，2026-11-27 收紧）**：**数据反馈不了艺术，是否美观只能由人判断。**
机器能验的只是「有没有违反某条被引用的建议」——它是可追溯的合规点，不是美感判据。
所以本库不设计分、不算美观指标、不拿扫描结果当验收结论。
**而正因为「美」判不了，我们不判美**：判的只是「这条建议照做了没有」，所以判定权不需要交给人（用户 2026-11-27 裁定，见 `CHARTER.md`「判定」）。

## 逐条判定

| ID | 域 | 标题 | 方式 | 判据 | 规则文件 |
| --- | --- | --- | --- | --- | --- |
| `CLREQ-01` | typography | 中文正文两端对齐 | **T1** | 中文语境下正文容器写 text-align:left/start | typography |
| `CLREQ-02` | typography | 中文对齐不只是调词距 | **T1** | 中文语境下 word-spacing 被设成非 normal 的值 | typography |
| `CLREQ-06` | typography | 数字和百分号不许拆行 | **T2** | 渲染后数字与 %/℃ 是否被拆到两行 | render |
| `CLREQ-07` | typography | 中文正文不做行尾悬挂 | **T1** | 样式里用了 hanging-punctuation | typography |
| `CLREQ-08` | typography | 段首缩两个字 | **T3** | 印刷版心规范：网页长文与界面语境不同，静态判不了该不该缩进 | — |
| `CLREQ-09` | typography | 中文段间不加间距 | **T3** | 与 CLREQ-08 在网页上互斥，取哪条要看文体 | — |
| `CLREQ-12` | typography | 行距取字高的五成到一倍 | **T1** | 中文语境下正文 line-height 数值 >2.2 或 <1.3 | typography |
| `CLREQ-15` | typography | 中文有横排与直排两种行文模式 | **T3** | 直排是否成立取决于语境与实现方式 | — |
| `CLREQ-17` | typography | 中西间距不在中文标点前后调整 | **T1** | 正文出现「汉字+空格+中文标点」或「标点+空格+汉字」 | typography |
| `CLREQ-21` | typography | 汉字成行时字框紧贴 | **T1** | 中文语境下正文容器 letter-spacing 非 0 | typography |
| `CLREQ-22` | typography | 拉丁字母与数字交给排版引擎 | **T1** | 内容里出现全角 ASCII（ＡＢＣ１２３） | typography |
| `RU-TY-03` | typography | 长文段落每行 45–75 字符 | **T1** | 正文容器宽度 ÷ 字号 ≈ 每行字符数 >90 | typography |
| `RU-TY-04` | typography | 行高与字号成反比 | **T1** | 大字号文字的行高比 ≥ 小字号文字的行高比 | typography |
| `TYPO-03` | typography | 小屏行短，行高可收到 1.2–1.3 | **T2** | 375px 视口下正文行高比没有跟着行宽变短 | render |
| `TYPO-04` | typography | 正文基准 16–18px，别搬印刷点数 | **T1** | 正文 p/body 的 font-size <15px | typography |
| `TYPO-05` | typography | 基准字号用 em / rem / 百分比 | **T1** | html 的 font-size 用 px 写死 | typography |
| `TYPO-06` | typography | 标题字号从正文的 2–3 倍起 | **T1** | h1 字号 ÷ 正文 <1.8 | typography |
| `TYPO-08` | typography | 同族两三个字重就够撑层级 | **T1** | 全页 font-weight 取值 >4 种 | typography |
| `A11Y-02` | a11y | 轮播的推进由访客决定 | **T2** | 2 秒内轮播自己换页，且页面上没有暂停控件 | render |
| `APG-02` | a11y | 模态对话框按 Esc 必须能关 | **T1** | 有 dialog 但脚本里找不到 Escape 处理 | a11y |
| `APG-04` | a11y | 下拉展开状态要写进 aria-expanded | **T1** | 触发器有 aria-controls 却没有 aria-expanded | a11y |
| `FLUENT-23` | a11y | 图标与控件对相邻色至少 3:1 | **T1** | 同一规则块里 border-color 与背景对比 <3:1 | a11y |
| `FLUENT-37` | a11y | 纯图标徽章也要有可访问名 | **T1** | 徽章容器里只有图标或数字，没有可访问名 | a11y |
| `IDP-02` | a11y | 焦点顺序跟着源码顺序走 | **T1** | tabindex 写成正整数 | a11y |
| `IDP-10` | a11y | 标签页只让当前项进 Tab 序列 | **T1** | tablist 里 ≥2 个 tab 全在 Tab 序列 | a11y |
| `IDP-13` | a11y | 导航地标里放链接列表 | **T1** | nav 里没有 ul/ol | a11y |
| `IDP-29` | a11y | 行内链接不能只靠颜色区分 | **T1** | 正文 a 去了下划线，又没有别的区分手段 | a11y |
| `USWDS-08` | a11y | 出错时把错误写进页面标题 | **T2** | 页面上有错误汇总，但 title 不含「错误/Error」 | render |
| `USWDS-09` | a11y | 别替用户把焦点挪到下一格 | **T1** | 脚本在输入满 maxlength 后调用 focus() | a11y |
| `USWDS-10` | a11y | 不能改的值用只读，不用禁用 | **T1** | input/select/textarea 用 disabled 而不是 readonly | a11y |
| `USWDS-11` | a11y | 关闭按钮放最后，别让读屏先念它 | **T1** | dialog 里第一个可聚焦元素是关闭按钮 | a11y |
| `WCAG-01` | a11y | 可点目标至少容得下 24×24 | **T2** | 可点目标实测 <24×24 CSS px | render |
| `WCAG-02` | a11y | 欠尺寸目标靠圆形间距隔开 | **T2** | 欠尺寸目标的 24px 判定圆相交 | render |
| `WCAG-11` | a11y | 重复出现的导航，相对顺序要一致 | **T1** | 同一文件里两个 nav 的链接相对顺序不同 | a11y |
| `WCAG-12` | a11y | 同一功能在各页用同一个名字 | **T1** | 同一文件里同类控件的名字不一致 | a11y |
| `WCAG-13` | a11y | 状态消息不抢焦点也要被念出来 | **T1** | 有 toast/成功条却没有 role=status/alert 或 aria-live | a11y |
| `FLUENT-35` | component | 工具提示要挂到目标元素上 | **T1** | tooltip 的 id 没被任何 aria-describedby 引用 | component |
| `FLUENT-39` | component | 开关标签不要写成问句 | **T1** | switch 的标签以问号结尾 | component |
| `FORM-04` | component | 有界输入用有界控件 | **T1** | 数量/年龄类字段是 type=text，且没有 min/max/pattern | component |
| `FORM-07` | component | 占位提示不能当标签 | **T1** | placeholder 当标签（与 IDP-17 同一处缺陷，一并列出） | component |
| `FORM-08` | component | 必填项要标出来 | **T1** | 有 required 字段，全页却没有任何必填标记 | component |
| `IDP-15` | component | 会跳转的链接别标成按钮 | **T1** | a[href] 上加了 role=button | component |
| `IDP-17` | component | placeholder 不能当标签 | **T1** | placeholder 当标签 | component |
| `IDP-18` | component | 错误提示放在提交按钮上方 | **T1** | 错误汇总出现在第一个输入框之前 | component |
| `IDP-20` | component | 菜单要紧跟在按钮后面 | **T1** | aria-controls 指向的面板离触发器很远（跨出所在容器） | component |
| `SOC-03` | component | 署名回显只给名字和头像 | **T1** | 发帖框旁回显「姓名 · N 岁 · 地点」 | component |
| `SOC-05` | component | 每条内容身边都有举报入口 | **T1** | 内容条目 ≥2，举报入口却少于条目 | component |
| `USWDS-01` | component | 必填符号要配一句图例 | **T1** | 用星号标必填，页面上没有图例 | component |
| `USWDS-02` | component | 表单顺序由 DOM 决定 | **T1** | 表单用 order / *-reverse 重排视觉顺序 | component |
| `USWDS-03` | component | 带分段的号码别拆成多个框 | **T1** | 同一串号码被拆成多个输入框 | component |
| `USWDS-04` | component | 下拉的标签不能被默认项顶替 | **T1** | select 只靠「请选择」当标签 | component |
| `USWDS-05` | component | 选择不该顺手提交表单 | **T1** | change 事件里直接 submit() 或跳转 | component |
| `USWDS-06` | component | 别替用户改姓名的大小写 | **T1** | 姓名类字段被 toUpperCase / text-transform:capitalize | component |
| `DS-01` | copy | 不写「不是 X，而是 Y」的对偶 | **T1** | 「不是…而是…」「不只是…更是…」 | copy |
| `DS-06` | copy | 开场先报幕，算毛病 | **T1** | 「接下来，让我们一起…」这类报幕开场 | copy |
| `DS-08` | copy | 英文文案不拿破折号当万能连接符 | **T1** | 英文文本用 — 或 – 连接从句 | copy |
| `DS-09` | copy | 英文文案不靠 -ly 副词加强语气 | **T1** | really/just/literally/actually/simply 等加强词 | copy |
| `FLUENT-28` | copy | 别夸用户的问题好 | **T1** | Great question / Awesome 这类夸赞 | copy |
| `GOVUK-04` | copy | 别把内部术语甩给用户 | **T1** | 错误码、Unauthorized、非法参数 | copy |
| `GOVUK-05` | copy | 标签短、直接、不加冒号 | **T1** | label 文本以冒号结尾 | copy |
| `GOVUK-07` | copy | 错误文案的禁词 | **T1** | 错误区里出现 please/sorry/valid/invalid/oops | copy |
| `SOC-15` | copy | 举报入口的措辞全站统一 | **T1** | 同一页举报入口措辞不一致 | copy |
| `USWDS-12` | copy | 提示的第一句要说明它是什么 | **T1** | 提示首句不是「错误/警告/已保存」 | copy |
| `USWDS-13` | copy | 问「曾用名」，不问「婚前姓」 | **T1** | 出现「婚前姓 / Maiden name」 | copy |
| `VOICE-12` | copy | 交互文案里没有分号这种东西 | **T1** | 提示语里出现分号 | copy |
| `VOICE-15` | copy | 别把用户的东西叫「我的」 | **T1** | 导航或链接文本以「我的」开头 | copy |
| `VOICE-19` | copy | 一句话 15–20 个词 | **T1** | 英文句子超过 30 词 | copy |
| `DATA-01` | dataviz | 条形图要有零基线 | **T1** | 纵轴刻度最小值 >0，页面上又有柱形 | dataviz |
| `DATA-08` | dataviz | 去掉轴标签的尾零 | **T1** | 刻度文本带无信息量的尾零 | dataviz |
| `DATA-11` | dataviz | 折线只连连续数据 | **T1** | 折线/路径 + 无序分类横轴 | dataviz |
| `DATA-14` | dataviz | 避免次坐标轴 | **T1** | 出现右侧第二个纵轴 | dataviz |
| `DATA-22` | dataviz | 高亮别超过一成 | **T3** | 高亮面积占比要看渲染，且「什么算高亮」是意图问题 | — |
| `ICON-15` | color | 图标边框用 20% 黑，不用浅灰 | **T1** | 图标类选择器用固定浅灰描边 | color |
| `RU-CL-01` | color | Web 色值优先用 HSL | **T1** | 零 hsl()，色值字面量却 ≥6 | color |
| `RU-CL-02` | color | 灰色备 8–10 级 | **T1** | 声明了色板，灰阶却 <4 | color |
| `RU-CL-09` | color | 亮色要手挑，别用半透明白叠 | **T1** | hover 态用 rgba(255,255,255,…) 叠亮 | color |
| `IDP-25` | layout | 文章以标题开头，不以日期开头 | **T1** | main 里 h1 之前先出现日期 | layout |
| `SOC-08` | layout | 帖子默认倒序 | **T1** | 列表项按日期升序排列 | layout |
| `SPC-01` | space | 顶边距只出现在相邻元素之间 | **T2** | 容器有内边距，首个子元素却还有 margin-top | render |
| `SOC-21` | system | 在场自动公开就要给隐身模式 | **T1** | 有在线状态，却没有隐身/下线入口 | system |
| `MOTION-09` | motion | 默认的 ease 要显式覆盖 | **T1** | transition/animation 简写里没有缓动函数 | motion |

## 降到 judgment 的 4 条

| ID | 理由 |
| --- | --- |
| `CLREQ-08` | 印刷版心规范：网页长文与界面语境不同，静态判不了该不该缩进 |
| `CLREQ-09` | 与 CLREQ-08 在网页上互斥，取哪条要看文体 |
| `CLREQ-15` | 直排是否成立取决于语境与实现方式 |
| `DATA-22` | 高亮面积占比要看渲染，且「什么算高亮」是意图问题 |

降级不是放弃：这 4 条在 `packs/` 与 `SKILL.md` 里照常出现，只是不再冒充「机器会替你发现」。
扫描器的价值在于**它说命中就真的违反了**；一条判不准的检查比没有检查更坏，因为它给出假清白。

## 规则模块的写法

```js
// tools/scan/rules/<域>.mjs
export const rules = [
  {
    id: 'RU-TY-03',
    run(ctx) {
      if (!ctx.isHtml) return;                 // 只看 HTML
      const hits = /* ... */;
      for (const h of hits) ctx.push(ctx.lineAt(h.index), 'RU-TY-03', '一句话说明，带具体值');
    },
  },
];
```

- **`ctx` 的接口见 `tools/scan/core.mjs` 顶部的注释**：`text/cssText/masked/visible/script`、
  `els(tag)`、`roles(role)`、`focusables()`、`txt(inner)`、`attr/hasAttr/hasRole`、
  `palette()`、`decl(prop)`、`lineAt(i)`、`lineOf(needle)`、`push(line,id,msg,extra)`、`skip(id,reason)`。
- **宁可漏报**：判据不成立就 `ctx.skip(id, '为什么不判')`，并在 `scan.mjs` 顶部保留这条口径。
- **一条规则崩了只让这条失效**：`registry.mjs` 用 `safeRun` 兜住，异常会记进「跳过的检查」。
- 每个模块文件开头写清：这一组规则的**共同前提**（例如「只判中文语境」）与**明确不判什么**。
- 文案：中文，一句说完，带具体值（选择器、色值、数值），不超过约 60 字。
