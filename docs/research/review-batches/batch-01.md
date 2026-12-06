# 复核批次 01/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## A11Y-16 · 长文阅读可让读者自选配色

`a11y` · suggestion · `accessibility-for-everyone` · **confidence: low**

**断言**：有些阅读障碍者读特定的文字与背景配色会更轻松，因此值得在站点偏好里提供自选配色的选项。

> "Dyslexic readers sometimes find it easier to read using specific text and background color combinations." —— p.25
> "Including a dyslexia-friendly option in your site’s preferences will allow people with dyslexia to have a better experience each time they visit your site." —— p.25

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DS-10 · 中文不拿「打造 / 赋能」替掉「是 / 有」

`copy` · constraint · P2 · `humanizer` · **confidence: low**

**断言**：中文文案用「打造、赋能、助力、焕新、致力于」这类动词短语代替「是、有、做」，读不出具体动作，即算毛病。

> "Simple verbs are replaced with longer phrases." —— humanizer / §C.18 Pattern 18

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DS-11 · 中文标题不写「欢迎回来」

`copy` · constraint · P2 · `unslop` · **confidence: low**

**断言**：中文界面把「欢迎回来，某某」「你好，某某」当页面标题，即算毛病。

> "No greeting headlines like `Welcome back, Damir! 👋`." —— unslop / SKILL.md §4 Copy

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DS-12 · 中文不堆「一键 / 极致 / 颠覆」

`copy` · constraint · P2 · `unslop` · **confidence: low**

**断言**：中文文案用夸饰词代替功能说明——「一键、秒级、极致、颠覆、无缝、全场景」——即算毛病；这些词不说明东西到底做什么。

> "No hype words like supercharge, seamless, unlock, magic, revolutionize or game-changing" —— unslop / SKILL.md §4 Copy

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DS-13 · 中文界面文案不用感叹号

`copy` · constraint · P2 · `unslop` · **confidence: low**

**断言**：中文界面文案用感叹号（「！」「！！」）加强语气即算毛病；状态、按钮、标题都写成陈述句。

> "No exclamation marks in interface text, and never `!!`." —— unslop / SKILL.md §4 Copy

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-02 · 零基线是稳妥默许，不是已证实的定律

`dataviz` · suggestion · `better-data-visualizations` · **有冲突**

**断言**：把零基线当成已被证实的知觉定律是不准确的：有新兴研究显示，条形图从非零起点开始，未必会让读者对数据的感知产生偏差。

> "There is emerging research in this area that suggests that perhaps starting bar charts at something other than zero does not bias our perception of the data." —— p.85

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-14 · 双轴的一条合法例外

`dataviz` · suggestion · `better-data-visualizations` · **有冲突**

**断言**：「不要用双轴」不是绝对禁令：当两条轴表示的是**同一个度量的两种单位**（摄氏与华氏），可以共用一图——那不是两个变量，而是一个变量的换算。

> "A possible exception to the “no dual axis chart” rule is if you are showing a translation of a single measure, for example Fahrenheit and Celsius temperatures." —— p.164

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-12 · 行距取字高的五成到一倍

`typography` · suggestion · `clreq` · **有冲突**

**断言**：版心行距通常取字框高度的 50%–100%；行长较短或字号较小时取小值，超过字高也不会更好读。

> "commonly set to a value between 50% and 100% of the height of the character frame" —— 7.1.1.5 Considerations when designing the type area（p.115）

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-04 · 对话框是打断，不是通知

`component` · suggestion · `fluent2` · **有冲突**

**断言**：对话框是打断，只用于重要动作；只是告知刚发生的结果且无需操作，用 toast；只是补充不影响当前流程的背景，用 popover。

> "Dialogs are often interruptions, so use them for important actions." —— Dialog / Dialog Preview

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FORM-10 · 缺必填项不必打断录入

`component` · suggestion · `about-face-4` · **有冲突**

**断言**：必填项还空着时，不一定适合把用户停下来指出这一项；可以用非模态的反馈让他先继续。

> "it isn’t necessarily appropriate for the application to stop the clerk and point out this failure" —— p.358

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FORM-12 · 停顿半秒再校验

`component` · suggestion · `about-face-4` · **有冲突**

**断言**：被动校验可以并行跑一个约半秒的倒计时，每次按键重置；用户一停手就分析已经输入的内容。

> "The timer should be set to approximately half a second." —— p.647

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FORM-14 · 同一信息接受多种写法

`component` · suggestion · `designing-interfaces` · **有冲突**

**断言**：对日期、地址、电话、卡号这类输入，应当接受多种合法书写格式，而不是只认一种。

> "Accept multiple formats for dates, addresses, phone numbers, credit card numbers, and so on" —— p.370

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## HIG-05 · 别用「我们」扛事

`copy` · suggestion · `apple-hig` · **有冲突**

**断言**：界面文字尽量不出现人称代词：不写「我们」，少写「我的／你的」；让动作和对象自己说话。

> "Avoid using *we* altogether because it may be unclear who the “we” in question refers to." —— HIG / Writing

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## M3-06 · 状态用覆盖层加，不换元素本身的颜色

`color` · suggestion · `material3` · **有冲突**

**断言**：状态层是盖在元素上的一层半透明覆盖，用来表示该元素当前的状态；它可以覆盖整个元素，也可以只覆盖一块圆形区域。

> "A state layer is a semi-transparent covering on an element that indicates its state." —— Ripple / intro

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## M3-09 · 分隔线的跨度说明分组强度

`layout` · suggestion · `material3` · **有冲突**

**断言**：用通栏的分隔线分开无关内容组成的大块；用内缩的分隔线分开同一区块内的相关内容。

> "Use full width dividers to separate larger sections of unrelated content." —— Divider / Usage

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TYPO-05 · 基准字号用 em / rem / 百分比

`typography` · suggestion · `on-web-typography` · **有冲突**

**断言**：正文的基准字号宜用 em、rem 或百分比定义，让它能对上一整排视口与设备，也保住用户在浏览器里放大文字的余地；只有确实需要固定尺寸的元素才写 px。

> "it’s still best to use ems, rems (root em, whose value is relative to the html element), or percentages" —— p.97

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## UNDO-04 · 撤销覆盖整个应用，不分入口

`component` · suggestion · `about-face-4` · **有冲突**

**断言**：撤销应做成覆盖整个应用的功能：无论上一步是直接操作、菜单命令还是弹层里确认的，都进同一个撤销栈、按同一次撤销退回。

> "Undo works best as a global, app-wide function that undoes the last action" —— p.396

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## UNDO-08 · 保存不等于确认，别清空撤销历史

`component` · suggestion · `about-face-4` · **有冲突**

**断言**：用户保存工作不等于确认了这次所有改动；保存之后仍应能撤销到保存前。

> "Just because the user has saved her work to avoid losing it in a crash doesn’t necessarily mean that she wants to commit" —— p.396

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## UNDO-09 · 操作历史跨会话留着

`component` · suggestion · `designing-interfaces` · **有冲突**

**断言**：有条件时把操作历史跨会话保留，让用户能回看一周前甚至更早做过什么。

> "If you can, keep track of the history across sessions" —— p.304

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-05 · Alert 只留给可能丢东西的决定

`component` · constraint · P1 · `fluent2` · **有冲突**

**断言**：Alert dialog 只用于可能造成损失的决定，例如未保存的改动或确认破坏性操作；普通确认不要升级成 alert。

> "Alert dialogs are forceful interruptions. Use them only in cases of potential loss, like unsaved changes or confirming destructive actions." —— Dialog / Types / Alert

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-10 · 先汇总错误，再逐字段标错

`component` · constraint · P1 · `fluent2` · **有冲突**

**断言**：表单提交失败时，先把焦点移到表单顶部的错误汇总（必要时滚动页面），再在每个出错字段旁用内联错误重复具体问题。

> "When a form is submitted with errors, focus moves up to the message bar at the top of the form, scrolling the page, if necessary. The specific errors are then reinforced with one or more inline error messages next to the problematic fields." —— Message bar / Layout / Within a form

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FORM-04 · 有界输入用有界控件

`component` · constraint · P1 · `about-face-4` · **有冲突**

**断言**：输入值有边界时，应当用有界控件（微调器、滑块、下拉）来承接，而不是给一个什么都能输入的文本框。

> "Use bounded controls for bounded input." —— p.640

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FORM-05 · 界限要事先看得见

`component` · constraint · P1 · `about-face-4` · **有冲突**

**断言**：有界控件必须让用户在输入之前就看得到可接受范围；输完才拒绝取值的文本框不算有界控件。

> "A text field that rejects the user’s input after he enters it is not a bounded control. It is a rude control." —— p.640

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FORM-06 · 有限取值不要文本框

`component` · constraint · P1 · `about-face-4` · **有冲突**

**断言**：可接受的值是有限的一串时，不应当用文本编辑控件，应当让用户从列表或有界控件里选。

> "if the desired values are finite, the text edit control should not be used" —— p.646

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FORM-08 · 必填项要标出来

`component` · constraint · P1 · `designing-interfaces` · **有冲突**

**断言**：表单里必须填的字段要清楚标出来，让用户在开始填之前就知道哪些可以跳过。

> "clearly mark the required fields, and don’t make too many of them required" —— p.41

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GOVUK-06 · 错误信息要平实、正面、直给

`copy` · constraint · P1 · `govuk-design-system` · **有冲突**

**断言**：错误信息要平实、正面、直给：说清发生了什么、怎么改，不绕弯子，也不靠客套缓和。

> "The message must be in plain English, use positive language and get to the point" —— GOV.UK / Error message

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GOVUK-07 · 错误文案的禁词

`copy` · constraint · P1 · `govuk-design-system` · **有冲突**

**断言**：错误文案里不用技术行话（`form post error`、`error 0x0000000643`），不用 `please`、`sorry`、`valid`/`invalid`，不用 `forbidden`/`illegal`/`you forgot` 这类指责词，也不用幽默口语（如 `oops`）。

> "technical jargon like ‘form post error’, ‘unspecified error’ and ‘error 0x0000000643’" —— GOV.UK / Error message
> "humourous, informal language like ‘oops’" —— GOV.UK / Error message

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## USWDS-01 · 必填符号要配一句图例

`component` · constraint · P1 · `uswds` · **有冲突**

**断言**：用符号标必填时，表单一开头要给一句说明这个符号的含义，别让用户去猜星号是必填还是脚注。

> "Combine red asterisks ( * ) with a text description at the top of the form instructing the user of its meaning." —— USWDS / Form

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-05 · 出事涉及钱和数据时不许轻佻

`copy` · constraint · P1 · `conversational-design` · **有冲突**

**断言**：系统故障造成实质损失时不能轻佻，尤其涉及个人数据丢失的场合。这时恰当的是真诚道歉加一条快速补救路径，而不是一个玩笑或一个哭脸。

> "What isn’t charming is being too glib if the system failure causes a serious setback, especially anything involving the loss of personal data." —— p.79

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-13 · 横排用弯引号，直排改直角引号

`typography` · constraint · P2 · `clreq` · **有冲突**

**断言**：中国大陆的体例是横排用弯引号（“ ” ‘ ’）、直排改用直角引号（「」『』）；引号形式跟着书写方向换。

> "In horizontal writing, quotation marks are usually used. But in vertical writing, use corner brackets instead." —— 5.2 Quotations & citations（p.41）

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
