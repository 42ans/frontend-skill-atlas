# 复核批次 14/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## CLREQ-10 · 汉字与西文之间最多四分之一字

`typography` · constraint · P1 · `clreq`

**断言**：横排时相邻汉字与西文字母、数字之间可加不超过 1/4 汉字宽的字距或空白；西文落在行首或行尾时不加。

> "tracking or spacing between an adjacent Han character and a Western character or a European numerals of up to 1/4 em" —— 6.3.3 Mixed text composition in horizontal writing mode（p.101）
> "Use a spacing of no more than one-quarter of the width of a Han character between Han characters and Western letters or European numerals." —— p.16

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-15 · 中文有横排与直排两种行文模式

`typography` · constraint · P1 · `clreq`

**断言**：中文排版有直排与横排两种文本方向；同一套字符原则上换方向即可复用，只需调整部分标点的字面分布与方向。

> "Chinese composition has two text directions, vertical writing mode and horizontal writing mode." —— 2.1.1 Writing modes in Chinese（p.8）

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-17 · 中西间距不在中文标点前后调整

`typography` · constraint · P1 · `clreq`

**断言**：中西混排时，汉字与西文之间的间距不在中文点号（停顿号、句末号）的前后调整。

> "Tracking or spacing of Western alphas or European numerals is not adjusted before or after Chinese pause or stop punctuation marks" —— p.101

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-18 · 中西间距最小挤到 1/8 汉字宽

`typography` · constraint · P1 · `clreq`

**断言**：行内调整时，汉字与西文之间的间距最小只能压到 1/8 汉字宽，不能再小。

> "The spacing between Chinese and Western text within a line should be at least one-eighth of the width of a Chinese character." —— p.89

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-21 · 汉字成行时字框紧贴

`typography` · constraint · P1 · `clreq`

**断言**：汉字排成行时，原则上字框彼此紧贴，字与字之间不加额外空白，这就是密排。

> "When composing a line with characters, in principle, no extra spacing appears between their character frames." —— p.94

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-03 · 非零基线要讲明

`dataviz` · constraint · P1 · `storytelling-with-data`

**断言**：折线用非零基线时，要让受众知道你缩放了坐标轴，不能让他们以为看到的是从零起的变化幅度。

> "make it clear to your audience that you are using a nonzero baseline" —— p.68

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-04 · 颜色不编码数值

`dataviz` · constraint · P1 · `storytelling-with-data`

**断言**：颜色不能用来编码数值大小。红和蓝谁「更大」不是有意义的问题，颜色只适合做分类区分。

> "which is greater—red or blue?—this isn’t a meaningful question" —— p.121
> "line length, spatial position, or to a more limited extent, line width, size, and intensity can be used to reflect relative value" —— p.121

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-06 · 按 8% 与 0.5% 自查色盲

`dataviz` · constraint · P1 · `storytelling-with-data`

**断言**：配色要按约 8% 的男性、半个百分点（0.5%）的女性色盲来自查；最常见的是分不清红色与绿色的深浅。

> "Roughly 8% of men (including my husband and a former boss) and half a percent of women are colorblind." —— p.137

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-11 · 折线只连连续数据

`dataviz` · constraint · P1 · `storytelling-with-data`

**断言**：折线只用来连连续数据；分类数据用折线，会暗示那些点之间存在未必成立的连续关系。

> "it implies a connection between the points that may not make sense for categorical data" —— p.61

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-13 · 热图必须配图例

`dataviz` · constraint · P1 · `storytelling-with-data`

**断言**：用条件格式或热图给单元格上色时，要同时给出颜色到数值的图例，否则颜色无法被解释。

> "always include a legend to help the reader interpret the data" —— p.59

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-14 · 避免次坐标轴

`dataviz` · constraint · P1 · `storytelling-with-data`

**断言**：避免次坐标轴。把两套数据画在同一张图上、各用一根竖轴，会暗示两者之间存在未必存在的关系。

> "when you display two datasets against the same axis, it can imply a relationship that may or may not exist" —— p.84
> "I don’t recommend this approach because color can typically be used more strategically." —— p.84

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-26 · 预测与实际不能画成同一条线

`dataviz` · constraint · P1 · `storytelling-with-data`

**断言**：把预测值和实际值画成一条没有任何区别的线是错误；要用视觉线索把预测段与实际段区分开。

> "I often see forecast and actual data plotted together as a single line, without any distinguishing aspects" —— p.171
> "We can leverage visual cues to draw a distinction between the actual and forecast data" —— p.171

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DS-01 · 不写「不是 X，而是 Y」的对偶

`copy` · constraint · P1 · `humanizer`

**断言**：文案出现「不是 X，而是 Y」「不只是 X，更是 Y」「并非…而是…」这类否定式对偶即算毛病：Y 直接说出来更有力。

> "The negative half names something no one claimed, so the positive half sounds larger." —— humanizer / §A.1 Pattern 1

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DS-06 · 开场先报幕，算毛病

`copy` · constraint · P1 · `humanizer`

**断言**：文案先报幕再讲内容——「接下来，让我们一起看看」「话不多说」「先说明一下」「让我们深入探讨」——即算毛病。

> "The writer announces the point or stages a moment of candor instead of making the point." —— humanizer / §A.4 Pattern 4

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DS-08 · 英文文案不拿破折号当万能连接符

`copy` · constraint · P1 · `humanizer`

**断言**：仅适用于英文文案：用 em dash（—）或 en dash（–）连接从句、插入补充语，即算毛病；换成句号、逗号、冒号或括号。

> "A dash lets the writer skip choosing how two clauses relate, so a model reaches for it everywhere." —— humanizer / §B.8 Pattern 8

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DS-09 · 英文文案不靠 -ly 副词加强语气

`copy` · constraint · P1 · `stop-slop`

**断言**：仅适用于英文文案：用 -ly 副词或 really、just、literally、actually、simply 这类词加强语气，即算毛病——删掉后句子意思不变，就说明它本来不该在。

> "Kill all adverbs. No -ly words. No softeners, no intensifiers, no hedges." —— stop-slop / phrases.md Adverbs

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-02 · 一个版面只留一个主按钮

`component` · constraint · P1 · `fluent2`

**断言**：一个版面只给最重要的动作 primary 样式；如果有多个同等优先级的动作，所有按钮都用中性背景，而不是都做成 primary。

> "Only use one primary button in a layout for the most important action. If there are more than two buttons with equal priority, all buttons should have neutral backgrounds." —— Button / Layout

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-08 · Toast 不承载必须完成的动作

`component` · constraint · P1 · `fluent2`

**断言**：Toast 只承载可看可不看的信息；如果人必须做某个动作才能继续，改用常驻 message bar 或 dialog。

> "Don’t use toasts for necessary actions. If you need the encourage people to take an action before moving forward, try a more forceful surface like a message bar or a dialog." —— Toast / Behavior / Conditional dismissal

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-23 · 图标与控件对相邻色至少 3:1

`a11y` · constraint · P1 · `fluent2`

**断言**：交互组件与非文本组件（如图标）对相邻颜色的对比度至少 3:1。

> "Interactive components and non-textual components (like icons) must have a contrast ratio of at least 3:1 against adjacent colors." —— Accessibility / Color

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-26 · 小图标只表意，不当点击目标

`icon` · constraint · P1 · `fluent2`

**断言**：较小的图标可以用来传达信息或强化概念，但不应被用作交互元素。

> "Smaller icons can give information or reinforce an idea, but should not be used for interaction." —— Iconography / Size and interaction

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-28 · 别夸用户的问题好

`copy` · constraint · P1 · `fluent2`

**断言**：界面里的 AI 文案不要使用评价性语言，例如 Great question、Awesome job 这类夸赞。

> "Never use evaluative language" —— Content engineering / Evaluative language

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-29 · 用描述可观察行为的机器动词

`copy` · constraint · P1 · `fluent2`

**断言**：描述 AI 的行为时，要用适合机器的动词，并且动词描述的是可被观察的行为。

> "Use machine-appropriate verbs that describe observable behavior." —— Content engineering / Non-anthropomorphic

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-31 · 动效只动当前操作的那一块

`motion` · constraint · P1 · `fluent2`

**断言**：动效要限制在当前聚焦的那个元素上。

> "Keep the motion constrained to the element in focus." —— Motion / Focus

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-35 · 工具提示要挂到目标元素上

`a11y` · constraint · P1 · `fluent2`

**断言**：工具提示要用 id 与 aria-describedby 关联到它说明的目标元素上，读屏用户才能拿到这段说明。

> "For screen reader users, connect tooltips to their target element with an `id` attribute and `aria-describedby`." —— Tooltip / Accessibility

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FORM-07 · 占位提示不能当标签

`component` · constraint · P1 · `designing-interfaces`

**断言**：用占位提示（placeholder / Input Prompt）说明字段时，仍要保留常驻的字段标签，因为提示在用户输入后就被覆盖了。

> "don’t remove the labels—that prompt is gone once the user types over it" —— p.397

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FORM-15 · 拒绝了就要说，还要说为什么

`copy` · constraint · P1 · `about-face-4`

**断言**：主动校验的控件拒绝一次按键时，必须告诉用户已经拒绝，并且应当说明拒绝的原因。

> "it must tell the user it has done so. It also should tell the user why the rejection occurred" —— p.647

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FORM-16 · 错误就留在表单页上

`component` · constraint · P1 · `designing-interfaces`

**断言**：表单的错误信息应当直接放在表单所在的那一页上，而不是弹窗或另开一个错误页。

> "Place form error messages directly on the page with the form itself" —— p.416

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FORM-17 · 错误不能只靠红色

`a11y` · constraint · P1 · `designing-interfaces`

**断言**：用红色标错误是可以的，但不能只用颜色：还要有文字、加粗、图形等其他线索，因为很多人辨色困难。

> "Use it freely, but since so many people are colorblind with respect to red, use other cues, too" —— p.417

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GDS-01 · 用日常词替机构名目

`copy` · constraint · P1 · `gds-style-guide`

**断言**：同一个意思，能用日常词就不用机构的正式名目：读者说「罚款」，界面就写「罚款」，不写「财务处罚」「行政处罚事项」这类机构自造的名。

> "Use ‘fine’ instead of ‘financial penalty’" —— A–Z 词条：fine / p.4

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GDS-04 · 法律行话必留，就配平实摘要

`copy` · constraint · P1 · `gds-style-guide`

**断言**：内容必须保留法律原文（要照原文发布）时，另写一份平实语言摘要，不能只把原文丢给读者。

> "If you have to publish legal jargon, it will be a publication so write a plain English summary." —— A–Z 词条：Legal content / p.7

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
