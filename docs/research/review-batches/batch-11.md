# 复核批次 11/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## TOOL-69 · `ignores` 单独成一个配置对象，才是全局忽略

`tools` · suggestion · `eslint-docs`

**断言**：要整目录排除（`dist`、`coverage` 这类），`ignores` 必须单独写成一个配置对象、除了 `name` 不带别的键——这时它才是全局忽略，对所有配置对象生效；写在带 `rules` 的对象里，它只是那一段的排除。

> "When `ignores` is used without any other keys (besides `name`) in the configuration object, then the patterns act as global ignores. This means they apply to every configuration object (not only to the configuration object in which it is defined)." —— ESLint 文档 / Configure / Globally ignoring files with ignores
> "Note that only global `ignores` patterns can match directories." —— ESLint 文档 / Configure / Ignoring Code
> "This page explains how to use the `globalIgnores()` function to completely ignore files and directories." —— ESLint 文档 / Configure / Ignoring Code / 引言

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-70 · `files`/`ignores` 用 minimatch，相对配置文件所在目录求值

`tools` · suggestion · `eslint-docs`

**断言**：`files` 与 `ignores` 里的 pattern 用 minimatch 语法，并且按 `eslint.config.js` 所在目录求值；取反仍然写 `!` 前缀。

> "Patterns specified in `files` and `ignores` use [`minimatch`](https://www.npmjs.com/package/minimatch) syntax and are evaluated relative to the location of the `eslint.config.js` file." —— ESLint 文档 / Configure / Specifying files and ignores
> "You can also use negation patterns in `ignores` to exclude files from the ignore patterns, such as:" —— ESLint 文档 / Configure / Specifying files and ignores
> "If using an alternate config file via the `--config` command line option, then all patterns are evaluated relative to the current working directory." —— ESLint 文档 / Configure / Specifying files and ignores

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TYPO-01 · 行长拉长，行高要跟着加

`typography` · suggestion · `on-web-typography`

**断言**：行长与行高要成对调整：需要用更长的行长时，就同时加大行距；反过来，处在短行那端时，行距可以更紧。

> "If you do need to use a longer measure, you’ll want to balance it out by increasing the amount of space between lines" —— p.99

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TYPO-03 · 小屏行短，行高可收到 1.2–1.3

`typography` · suggestion · `on-web-typography`

**断言**：小屏上行长更短，行高可以从桌面的 1.5 往下收到 1.2–1.3；行距要跟着行长走，行长变短就不需要那么多行间呼吸。

> "If you’re sticking with a typical line-height of 1.5, you might nudge it down to 1.2 or 1.3 on smaller screens" —— p.120

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TYPO-04 · 正文基准 16–18px，别搬印刷点数

`typography` · suggestion · `on-web-typography`

**断言**：屏幕正文的基准字号取 16 或 18px（约 1–1.2em）。印刷品常见的 10pt（约 13px）是按更短的阅读距离定的，直接搬到屏幕上就偏小。

> "Considering the typical distance and common text sizes in printed matter—about 10 points or roughly 13 pixels, which reflects shorter reading distances—I tend to make my base type size 16 or 18 pixels, or 1–1.2 ems." —— p.97

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TYPO-06 · 标题字号从正文的 2–3 倍起

`typography` · suggestion · `on-web-typography`

**断言**：标题字号可以从正文的 2 倍或 3 倍取起点，再在这个比值上按实际排布微调；原书给的做法是先定正文、翻倍或翻三倍得到标题，副题落在两者中间。

> "I usually work in simple math, doubling or tripling the body text size to find a potential headline size." —— p.103

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TYPO-07 · 大字号撑得住轻字重

`typography` · suggestion · `on-web-typography`

**断言**：字号足够大时，细而轻的字重也容易读；尺寸与字重在一定范围内可以互相顶替——标题放大后不必再靠加粗抢注意力。

> "At larger sizes—especially in print or on a higher-resolution display—even delicate, light weights are easily readable." —— p.69

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TYPO-08 · 同族两三个字重就够撑层级

`typography` · suggestion · `on-web-typography`

**断言**：一个大家族里的字重不必全用：从中挑两三个（或再借一个宽度）就足以撑起整套层级，比引入第二款字体省事。

> "I wouldn’t recommend using all of the weights from a large family, but two or three are enough" —— p.91

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TYPO-09 · 层级可以靠字重、字距、对齐

`typography` · suggestion · `on-web-typography`

**断言**：标题不必只靠加大字号来与正文拉开距离：字重、字距、对齐（以及颜色）同样能承担层级，字号可以不那么夸张。

> "you can also opt to emphasize them through weight, spacing, alignment" —— p.102

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## UNDO-01 · 先让它可逆，再谈要不要拦

`component` · suggestion · `about-face-4`

**断言**：与其在动作之前弹一个确认框，不如先让这个动作容易撤销，再用常驻反馈让人事先知情。

> "Confirmations pass the buck to users." —— p.681
> "The proper solution is to make the action easily reversible and provide enough modeless feedback" —— p.681

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## UNDO-02 · 确认框只在用户几乎必点否时出现

`component` · suggestion · `about-face-4`

**断言**：确认框只应在用户几乎一定会点否或取消时出现；用户很可能点「是」的场合，它只会训练出盲点。

> "For confirmation dialogs to work, they must appear only when the user will almost definitely click the No or Cancel button." —— p.682

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## UNDO-06 · 撤销按用户的说法建模，不按实现

`component` · suggestion · `about-face-4`

**断言**：撤销功能最不该照实现方式建模，而应照用户理解的「我刚做了什么」来切分单元、起名字。

> "of all the facilities in an app, Undo should be modeled the least like its construction methods" —— p.394
> "define and name them in terms of how the user thinks about the operations, not how the computer thinks about them" —— p.301

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## UNDO-07 · 撤销项要写明撤掉的是什么

`component` · suggestion · `about-face-4`

**断言**：撤销入口写明下一次撤销的具体操作，通常比一个始终不变的字样更好用。

> "Explanatory Undo is, generally, a much more pleasant feature than blind Undo." —— p.397
> "That’s why the Smart Menu Items are absolutely critical to usability here." —— p.302

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## UNDO-10 · 撤销栈之外再留一份已删数据

`component` · suggestion · `about-face-4`

**断言**：除了撤销栈，还该有一份单独收集已删文字与数据的缓冲，供用户按需翻查取回。

> "an independent buffer that collects all deleted text or data" —— p.403

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## UNDO-13 · 不可逆的发送留几秒反悔窗口

`component` · suggestion · `about-face-4`

**断言**：对真正不可逆的发送（邮件、通知、对外发布），可以在点下之后延迟几秒才真正执行，把这几秒做成可撤销的窗口。

> "Gmail gives you a short amount of time to halt an e-mail by not actually sending it for a few seconds" —— p.405

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## UNDO-14 · 不许撤销时，给调整途径和审计痕迹

`component` · suggestion · `about-face-4`

**断言**：当业务规则或制度不允许撤销时，仍应提供反向或调整该动作的途径，并留下审计痕迹。

> "providing a way to reverse or adjust the action while leaving an audit trail" —— p.405

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-08 · 墨水要用来显示数据

`dataviz` · suggestion · `the-visual-display-of-quantitative-information`

**断言**：图上的墨，大部分应当用来呈现数据信息，并且随所表示的数值一起变化。

> "A large share of ink on a graphic should present data-information, the ink changing as the data change." —— p.88

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-10 · 用白色网格线代替刻度

`dataviz` · suggestion · `the-visual-display-of-quantitative-information`

**断言**：把数据条的一部分擦成白色网格线，标出的坐标位置比只剩刻度更精确。

> "Even part of the data measures can be erased, making a white grid, which shows the coordinate lines more precisely than ticks alone" —— p.122

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-11 · 框线只到数据的实测边界

`dataviz` · suggestion · `the-visual-display-of-quantitative-information`

**断言**：框线应当只延伸到数据的实测极限，而不画到取整的刻度上。

> "The frame lines should extend only to the measured limits of the data" —— p.125

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-12 · 轴端直接标数据极值

`dataviz` · suggestion · `the-visual-display-of-quantitative-information`

**断言**：轴两端改用数据真实极值来标注的范围框，比用整数刻度标注的范围框少两处作刻度的非数据墨。

> "two tick-marks less of non-data-ink, the range-frame with range-labels is superior to the range-frame with round number labels" —— p.143

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-13 · 边距里的数字可以替掉框线

`dataviz` · suggestion · `the-visual-display-of-quantitative-information`

**断言**：把观测数值直接放进图边距，可以去掉标准坐标框，连范围框也能省，并取代坐标刻度。

> "the numbers in the margin eliminate the standard frame and even a range-frame, replace the coordinate ticks" —— p.146

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-15 · 线纹填充换成灰阶网点

`dataviz` · suggestion · `the-visual-display-of-quantitative-information`

**断言**：交叉阴影填充应当换成灰阶网点填充。

> "Cross-hatching should be replaced with tint screens of shades of gray." —— p.106

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-17 · 数据密度就是条目数除以面积

`dataviz` · suggestion · `the-visual-display-of-quantitative-information`

**断言**：一张图的数据密度，等于数据矩阵里的条目数除以图形面积。

> "data density of a graphic = number of entries in data matrix area of data graphic" —— p.155

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-20 · 图可以缩到一半还读得清

`dataviz` · suggestion · `the-visual-display-of-quantitative-information`

**断言**：许多数据图形的面积可以缩到目前发布尺寸的一半，而可读性几乎没有损失。

> "Many data graphics can be reduced in area to half their currently published size with virtually no loss in legibility" —— p.162

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-21 · 图宜横长，不宜竖高

`dataviz` · suggestion · `the-visual-display-of-quantitative-information`

**断言**：图形应当趋向横向，水平方向比垂直方向长。

> "Graphics should tend toward the horizontal, greater in length than height" —— p.179

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-22 · 没有别的依据，就宽出五成

`dataviz` · suggestion · `the-visual-display-of-quantitative-information`

**断言**：没有其他依据时，把横向图形做成宽度比高度多约 50%。

> "Otherwise, move toward horizontal graphics about 50 percent wider than tall:" —— p.183

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-23 · 小而杂的标注数据先进表格

`dataviz` · suggestion · `the-visual-display-of-quantitative-information`

**断言**：规模小、不作比较、标注又多的数据集，通常适合放进表格。

> "He was right: small, noncomparative, highly labeled data sets usually belong in tables." —— p.30

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-24 · 表达量级，灰阶比彩色稳

`dataviz` · suggestion · `the-visual-display-of-quantitative-information`

**断言**：表现数量差别时，变化的灰阶比彩色更好。

> "Because they do have a natural visual hierarchy, varying shades of gray show varying quantities better than color." —— p.148

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-25 · 只有图能在一小块地方装下这么多数字

`dataviz` · suggestion · `the-visual-display-of-quantitative-information`

**断言**：只有图，才能把这样体量的数据放在这样小的空间里。

> "Only a picture can carry such a volume of data in such a small space." —— p.13

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-01 · 表面像对话，不等于对话式

`copy` · suggestion · `conversational-design`

**断言**：一个界面在表面上像对话——能打字、会回嘴、语气像人——并不等于它在实践中具备对话性。对话式的最低判据不是对话的外观，而是它是否让人更容易达成目标。

> "an interface that seems conversational on the surface may not be conversational in practice" —— p.9

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
