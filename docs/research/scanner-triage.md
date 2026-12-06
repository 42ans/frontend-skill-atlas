# 扫描器缺口测绘（88 条 detect: scanner）

> **已被取代（2026-11-14）**：81 条的逐条判定与最终去处见 `docs/research/detectability.md`。
> 这份文档留着当过程记录——它当初按「A 27 / B 39 / C 8 / D 14」分类，结论是「51 条能写成检查」；
> 实际做下来是 70 条静态 + 7 条渲染，比当初估的多，因为「能不能判」常常取决于肯不肯写探针，而不是阈值有没有写在书里。

> 只判断「能不能写成检查」，不写代码。现有实现 6 条，见 `tools/scan.mjs`。
> 判据取自每条原子的「体征」与「修复」：修复里给出可量化阈值的才可能落成检查，只给方向的落到 C/D。

## 1. 结论

| 分类 | 条数 | 含义 |
| --- | --- | --- |
| A 纯 CSS | 27 | 可在现有 scan.mjs 里直接加规则 |
| B DOM 结构 | 39 | 需要新增 HTML 解析层 |
| C 需渲染 | 8 | 建议降级 render |
| D 不可脚本化 | 14 | 建议降级 judgment |
| 合计 | 88 | |

- 88 条里 6 条已实现（`RU-CL-05` `RU-CL-03` `RU-TY-02` `RU-TY-06` `RU-SP-04` `RU-SP-06`），全在 A 类，**实际待写 82 条**：A 21、B 39、C 8、D 14。
- A 类不等于容易：其中 5 条（TYPO-04、TYPO-06、TYPO-10、RU-TY-04、CLREQ-12）要的是**元素最终字号/行高**，不是「某条规则声明了什么」。不补级联解析就只能算弱提示，见 §4。
- D 类 14 条的共同点不是「难」，而是判据不在产物里：6 条在运行时行为、4 条要语义归类、4 条是产品决策或风格偏好。
- B 类 39 条里有 12 条（copy 域那一组）其实靠**文本模式**判：禁词、报幕短语、词表。它们要的是文本节点加一张可改的词表，不是布局——排在 B 后半批，因为词表比解析器便宜。
- 口径：本文冻结在 15:53 的仓库状态（88 条）。测量期间又有 6 条 `detect: scanner` 落盘
  （CLREQ-17、CLREQ-21、CLREQ-22、ICON-15、IDP-29、RU-CL-09，均 `status: draft`），未纳入本表；
  照本文判法它们大致 A/B 各半，下一轮补测时按 §3 的批次插入，不要重排已有批次。

## 2. 清单

按分类排序，同分类内按批次的施工程序（先组件、再结构、后文案）。

| ID | 域 | 标题 | 分类 | 检查规格（一句话：解析什么 + 触发条件） |
| --- | --- | --- | --- | --- |
| CLREQ-01 | typography | 中文正文两端对齐 | A | 正文选择器没有 `text-align: justify`，或声明为 left/start |
| CLREQ-02 | typography | 中文对齐不只调词距 | A | 正文块上出现非零 `word-spacing` |
| CLREQ-07 | typography | 正文不做行尾悬挂 | A | 正文选择器出现 `hanging-punctuation: allow-end` |
| CLREQ-08 | typography | 段首缩两字 | A | `p` 的 `text-indent` 缺失，或折算后不等于 2em |
| CLREQ-09 | typography | 中文段间不加间距 | A | 正文 `p` 的 `margin-block` 非 0 |
| CLREQ-12 | typography | 行距取字高五成到一倍 | A | 正文 `line-height` 折算后 <1.5 或 >2.0（要最终值） |
| RU-TY-01 | typography | 字号阶梯底密顶疏 | A | 12–18px 档距 >2px，或 >24px 相邻档差 <6px |
| RU-TY-02 | typography | 字号用 px/rem 不用 em | A | 已实现：`font-size` 用 em |
| RU-TY-04 | typography | 行高与字号成反比 | A | 按字号分桶求 line-height 比值，大字号桶不小于小字号桶（要最终值） |
| RU-TY-06 | typography | 全大写要加字距 | A | 已实现：uppercase 且无 letter-spacing |
| TYPO-02 | typography | line-height 写成无单位值 | A | `line-height` 带 px/%/em（单行定高控件白名单） |
| TYPO-03 | typography | 小屏行高收到 1.2–1.3 | A | `max-width` 断点内没有 line-height 覆盖 |
| TYPO-04 | typography | 正文基准 16–18px | A | 正文选择器 font-size <16px（要最终值） |
| TYPO-05 | typography | 基准字号用相对单位 | A | `html`/`body` 的 font-size 写 px |
| TYPO-06 | typography | 标题字号 2–3 倍正文 | A | h1 字号 / 正文字号 < 2（要最终值） |
| TYPO-08 | typography | 同族 2–3 字重 | A | 全表 font-weight 去重后 >3 档 |
| TYPO-10 | typography | 标题字号跟语义层级 | A | h1≤h2 或 h2≤h3，或相邻档差 <15%（要最终值） |
| RU-CL-02 | color | 灰色备 8–10 级 | A | 饱和度≈0 的色值去重后 <8 档 |
| RU-CL-03 | color | 色阶预先固定 | A | 已实现：`lighten()`/`darken()` |
| RU-CL-05 | color | 正文对比度 4.5:1 | A | 已实现：同块 color+bg；跨选择器底色仍算不出 |
| RU-CL-08 | color | 渐变色相差 ≤30° | A | 解析 gradient 两端色，色相差 >30° |
| RU-SP-04 | space | 尺度相邻档差 ≥25% | A | 已实现 |
| RU-SP-06 | space | 只从值表取尺寸 | A | 已实现 |
| MOTION-04 | motion | 动效不短于 100ms | A | transition/animation duration <100ms |
| MOTION-05 | motion | 动效不超 500ms | A | duration >500ms（开场/hero 白名单） |
| MOTION-09 | motion | 显式写缓动 | A | 简写里没有 timing-function，且无全局默认 |
| MOTION-16 | motion | 只动高性能属性 | A | transition-property 或 @keyframes 动 width/height/top/left/margin/box-shadow |
| IDP-16 | component | 输入控件要有绑定标签 | B | input/select/textarea 无 for-id 匹配、无包裹 label、无 aria-* |
| IDP-14 | component | 按钮就用 button 元素 | B | div/span/a[无 href] 带 onclick 或 class 含 btn |
| IDP-15 | component | 跳转链接别标 role=button | B | `a[href]` 上出现 `role="button"` |
| IDP-17 | component | placeholder 不能当标签 | B | 控件只有 placeholder，无 label/aria-* |
| IDP-18 | component | 错误提示在提交按钮上方 | B | role=alert 或 id 含 error 的元素排在 submit 之后 |
| FORM-07 | component | placeholder 不能当标签 | B | 同 IDP-17，按字段粒度报 |
| FORM-08 | component | 必填项要标出来 | B | 有 required 但 label 无可见标记，且顶部无图例 |
| FORM-04 | component | 有界输入用有界控件 | B | 标签或 name 含数量·金额·年龄的 `input[type=text]`，无 min/max |
| USWDS-01 | component | 必填符号配图例 | B | 用 `*` 标必填但页面没有解释该符号的句子 |
| USWDS-02 | component | 表单顺序由 DOM 决定 | B | 表单控件匹配到 order/row-reverse/grid-area/absolute 的规则 |
| USWDS-03 | component | 号码别拆多个框 | B | 同一 name 前缀下 ≥2 个 input，标签含区号/中间/后四位 |
| USWDS-04 | component | 下拉标签不被默认项顶替 | B | select 无可见 label，或 label 被 sr-only/display:none 藏掉 |
| USWDS-06 | component | 别替用户改姓名大小写 | B | 姓名类字段上有 text-transform: capitalize/uppercase |
| IDP-05 | a11y | 每个交互元素有名字 | B | button/a/input 的可访问名（文本/aria-label/alt）算出来为空 |
| IDP-02 | a11y | 焦点顺序跟源码顺序 | B | 出现 `tabindex` ≥1 |
| IDP-04 | a11y | 语言声明在 html 上 | B | html 无 lang，或 lang 与正文语种粗判不符 |
| IDP-10 | a11y | 只有一个 tab 进 Tab 序列 | B | role=tab 中 tabindex≠-1 的多于一个，或选中项缺 aria-selected |
| IDP-13 | a11y | 导航地标里放链接列表 | B | nav 的直接子 `a` 未包在 ul/ol 里 |
| APG-04 | a11y | 展开状态写进 aria-expanded | B | combobox 触发器没有 aria-expanded（只验存在，验不了同步） |
| USWDS-10 | a11y | 不能改的值用只读 | B | 表单控件带 disabled 且不是提交按钮 |
| USWDS-11 | a11y | 关闭按钮放最后 | B | role=dialog 内关闭按钮索引早于标题或主操作 |
| WCAG-13 | a11y | 状态消息要被念出来 | B | 承载结果数/成功提示的容器无 role=status 或 aria-live |
| WCAG-11 | a11y | 重复导航相对顺序一致 | B | 跨页面抓同一 nav 的链接序列做比对 |
| IDP-25 | layout | 文章以标题开头 | B | main/article 的第一个标题级元素是日期块而非 h1 |
| IDP-20 | component | 菜单紧跟按钮 | B | aria-controls 指向的元素不是触发器的紧邻兄弟 |
| CLREQ-06 | typography | 数字和百分号不许拆行 | B | 文本里「数字＋空格＋%/℃」，且祖先没有 nowrap 包裹 |
| TYPO-15 | typography | 输出真弯引号 | B | 可见文本节点出现直引号（跳过 code/pre 与属性值） |
| DS-01 | copy | 不写「不是 X 而是 Y」 | B | 可见文本匹配 `不是…而是`/`不只是…更是`/`并非…而是` |
| DS-06 | copy | 开场先报幕 | B | 段落或提示以「接下来」「话不多说」「先说」「让我们」起句 |
| DS-08 | copy | 英文不拿破折号当连接符 | B | 英文文本节点含 `—` 或 `–` |
| DS-09 | copy | 不靠 -ly 副词加强 | B | 英文文本含 -ly 副词或 really/just/literally（要白名单） |
| GOVUK-04 | copy | 别把内部术语甩给用户 | B | 文案含 `ERR_`/HTTP 码/Unauthorized/非法参数/validation failed |
| GOVUK-05 | copy | 标签短、直接、不加冒号 | B | label 文本以 `：` 或 `:` 结尾，或含「请输入」 |
| GOVUK-07 | copy | 错误文案的禁词 | B | 错误区文本命中禁词表 please/sorry/invalid/oops/forbidden |
| USWDS-12 | copy | 提示第一句说明类型 | B | role=alert 文本不以「错误/警告/已保存/完成」开头 |
| USWDS-13 | copy | 问曾用名不问婚前姓 | B | label 文本含「婚前姓」或 Maiden name |
| VOICE-12 | copy | 交互文案没有分号 | B | 提示文本含 `；` 或 `;` |
| VOICE-15 | copy | 别把用户的东西叫「我的」 | B | 导航或标题文本含「我的」 |
| VOICE-19 | copy | 一句 15–20 词 | B | 英文句子切分后词数 >20 |
| RU-TY-03 | typography | 长文每行 45–75 字符 | C | 需排版后量每行字符数，静态 CSS 推不出 |
| SPC-01 | space | 顶边距只在相邻元素间 | C | 需算 margin 是否与 gap 叠加、首个子元素是否多出半行 |
| DATA-01 | dataviz | 条形图要有零基线 | C | 需看渲染后的轴下限；配置写在图表 JS 里 |
| DATA-08 | dataviz | 去掉轴标签尾零 | C | 刻度文本是渲染时才生成的 SVG 文本 |
| DATA-14 | dataviz | 避免次坐标轴 | C | 需看渲染后有几根纵轴 |
| DATA-22 | dataviz | 高亮别超过一成 | C | 需量高亮面积占整幅的比例 |
| WCAG-01 | a11y | 可点目标至少 24×24 | C | 需量渲染后的命中盒，不是图标尺寸 |
| WCAG-02 | a11y | 欠尺寸目标圆形间距 | C | 需几何计算相邻目标外接盒的判定圆是否相交 |
| CLREQ-15 | typography | 横排与直排两种模式 | D | 要不要直排取决于语种与内容；最多能查 rotate 冒充竖排 |
| RU-CL-01 | color | Web 色值优先用 HSL | D | hex 与 hsl 语义等价，扫出来只是风格警察 |
| SOC-08 | layout | 帖子默认倒序 | D | 默认排序键是后端行为，静态产物里没有声明 |
| SOC-21 | system | 在场公开要给隐身模式 | D | 功能是否存在，属产品决策 |
| DATA-11 | dataviz | 折线只连连续数据 | D | 「类目是否有序」要读语义 |
| SOC-03 | component | 署名回显只给名字头像 | D | 「哪些字段算身份回显」需产品语境 |
| SOC-05 | component | 每条内容旁有举报入口 | D | 哪块算一条 UGC 依赖模板约定，静态标记分不出 |
| USWDS-05 | component | 选择不该顺手提交 | D | 判据是 change 时的运行时行为；内联 onchange 只是其中一种写法 |
| A11Y-02 | a11y | 轮播推进由访客决定 | D | 有无暂停键、悬停是否停，要运行时交互 |
| APG-02 | a11y | 模态按 Esc 必须能关 | D | 键盘行为只能测，读不到 |
| USWDS-08 | a11y | 出错时写进页面标题 | D | 错误态是运行时状态，静态页只有一种 title |
| USWDS-09 | a11y | 别替用户挪焦点 | D | 运行时行为 |
| WCAG-12 | a11y | 同功能用同一个名字 | D | 「功能相同」需语义判定；只有同 href 两套文案可扫 |
| SOC-15 | copy | 举报措辞全站统一 | D | 需跨页比对「同一个动作」的叫法，语义为主 |

## 3. 建议的排期（每批 8–14 条）

- 批 1（A 前半，11 条，纯规则加法）：CLREQ-01、CLREQ-02、CLREQ-07、CLREQ-08、CLREQ-09、CLREQ-12、TYPO-02、TYPO-03、TYPO-04、TYPO-05、MOTION-09
- 批 2（A 后半，10 条 + 6 条已实现的回归基线）：RU-TY-01、RU-TY-04、TYPO-06、TYPO-08、TYPO-10、RU-CL-02、RU-CL-08、MOTION-04、MOTION-05、MOTION-16
- 批 3（B 前 13，表单与控件）：IDP-16、IDP-14、IDP-15、IDP-17、IDP-18、FORM-07、FORM-08、FORM-04、USWDS-01、USWDS-02、USWDS-03、USWDS-04、USWDS-06
- 批 4（B 中 13，结构与非文本）：IDP-05、IDP-02、IDP-04、IDP-10、IDP-13、APG-04、USWDS-10、USWDS-11、WCAG-13、WCAG-11、IDP-25、IDP-20、CLREQ-06
- 批 5（B 后 13，文案词表）：TYPO-15、DS-01、DS-06、DS-08、DS-09、GOVUK-04、GOVUK-05、GOVUK-07、USWDS-12、USWDS-13、VOICE-12、VOICE-15、VOICE-19
- 批 6（C 8，只改档位，不写脚本）：RU-TY-03、SPC-01、DATA-01、DATA-08、DATA-14、DATA-22、WCAG-01、WCAG-02
- 批 7（D 14，只改 detect 字段）：CLREQ-15、RU-CL-01、SOC-08、SOC-21、DATA-11、SOC-03、SOC-05、USWDS-05、A11Y-02、APG-02、USWDS-08、USWDS-09、WCAG-12、SOC-15

批 3 先行是因为 13 条里有 8 条共用同一份「控件 → 名字 → 错误区」的索引，一次建好后面全用得上。
批 7 不产生代码，但必须排在批 5 之后：词表类规则落地时才会暴露 D 类里那几个「只有一种写法可扫」的条目。

## 4. 需要先做的结构改造

1. **HTML 解析层**（B 类 39 条的地基）。现状是拿正则切 `<style>`，B 类要的是 tag 树、属性表、文本节点，
   以及「这条选择器落在哪些元素上」。代价：引 parse5（或自写 tokenizer）+ 一个够用的选择器匹配器
   （tag/class/id/属性/后代/子/`:first-child`），`scan.mjs` 从 264 行涨到约 700 行。
   不做的后果很具体：正则处理嵌套 `<div>` 与自闭合标签必然错位，DOM 顺序可信度不足以支撑
   IDP-18、IDP-20、USWDS-11 这类「谁在谁前面」的判断。
2. **级联层**（A 类里 5 条要它）。TYPO-04/06/10、RU-TY-04、CLREQ-12 问的是「这个元素最终字号/行高是多少」，
   逐块正则只知道规则声明了什么；`body{font-size:14px}` + `h1{font-size:2em}` 这种组合现在看是合规的。
   代价：特异性排序 + 继承链 + `@media` 上下文，约 150 行。不做就只能在规格里写「弱提示」，
   而弱提示正是本项目说过的空头支票。
3. **规则与代码分离**（B 类后 13 条要它）。禁词、报幕短语、-ly 副词、必填图例文案，改动频率远高于解析逻辑，
   且中英文规则不能混在一张表里。代价：新增 `data/rules/*.json` 与统一的 `skip` 原因出口
   （现在 `skipped` 只是字符串数组，无法统计「为什么没判」）。没有这一层，`scan.mjs` 会变成一个
   300 行的 if 链，改一个词就要发版。

## 5. 五条最该先实现

1. **IDP-16**（输入控件要有绑定标签）：P0，读屏直接失能；一次覆盖 IDP-17、USWDS-04、FORM-07 的大半判据，也是 B 解析层的第一块砖。
2. **IDP-14**（按钮就用 button）：P0，键盘用户完全按不动；实现只是「标签 + onclick/class」的组合判断，误报接近零。
3. **IDP-05**（每个交互元素有名字）：P0，图标按钮全部哑掉；可访问名算法（文本 / aria-label / alt / title）是 APG-04 与 IDP-10 的前置件。
4. **TYPO-02**（line-height 带单位）：P1，A 类里最简单、几乎无误报，用它验证「A 类加规则不必碰解析器」这条路可行，再铺其余 20 条。
5. **TYPO-10**（标题字号跟语义层级）：P1，h1–h6 一次覆盖整页层级；层级判错比单点样式错更伤，而它只需要一份级联后的字号表。

## 6. 补记：VALE 规则的证据来源（2026-11-13）

`gds-vale-styles` 的 6 条规则里，有 4 条的依据句不在 `extracts/gds-style-guide` 里——该快照只从 `gds-style-guide-govuk.md` 抽了 17 页，不含否定缩略式、全大写、冗长词表与 repetition 的实现说明。这几句都在同仓的 `gds-style-guide-technical.md` 与 `types-of-rules.md`，所以新增的 `VALE-*` 原子引用 `gds-vale-styles`（`verify-atoms` 的 GUIDELINES 条目，按本地仓全文核对），不借用 `gds-style-guide` 的书页快照：借了就会把「引文逐字存在」退化成「快照里没有」。
