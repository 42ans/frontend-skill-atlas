# 复核批次 15/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## GDS-05 · 名目词换成「是什么、拿它做什么」

`copy` · constraint · P1 · `gds-style-guide`

**断言**：只有内部人懂的流程名目词不要直接写出来；先说它是什么（模板、表格），再说清拿它做什么。

> "Do not use proforma - say what it is in plain English: a template or form, for example." —— A–Z 词条：Proforma / p.11

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GDS-08 · 摘要不重复标题和正文

`copy` · constraint · P1 · `gds-style-guide`

**断言**：摘要的职责是补标题和正文没说的那一句：不重复标题，也不重复正文，要具体。

> "not repeat the title or body text" —— A–Z 词条：Summaries / p.15

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GDS-10 · 缩写首次出现要展开

`copy` · constraint · P1 · `gds-style-guide`

**断言**：缩写第一次出现时，要在同一处给出全称，不能假定读者知道它是什么。

> "Explain the acronym at first use." —— A–Z 词条：COTS / p.3

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GDS-11 · 同一个对象只留一个说法

`copy` · constraint · P1 · `gds-style-guide`

**断言**：同一个对象选定一种叫法后，全文统一：决定用 local council，就不再混用 local authority。

> "Use local council instead of local authority where possible." —— A–Z 词条：local authority / p.7

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GDS-12 · 别拿流程名当字段名

`copy` · constraint · P1 · `gds-style-guide`

**断言**：字段标签不要用流程名当名词（「登录」），直接说用户要填什么：用户名、密码、证件号。

> "Do not use login as a noun - say what the user actually needs to enter" —— A–Z 词条：sign in or log in / p.14

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GRAM-01 · 「通过…，使…」没有主语

`copy` · constraint · P1 · `tushu-bianji-jiaodui-shouce`

**断言**：「通过勾选此项，使通知静音」这种句子没有主语。前半句是介词短语，做不了主语；后半句的「使」要求前面有个施事者，而那个位置是空的。

> "缺主语，删去“听了”，让“这个报告”作主语" —— p.73

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GRAM-06 · 减少用分数，不用倍数

`copy` · constraint · P1 · `tushu-bianji-jiaodui-shouce`

**断言**：表示数量**减少**时不能用倍数。「降低了三倍」在算术上没有对应值——降低一倍就已经是零了。减少要用分数或百分比：降到原来的三分之一、降低 40%。

> "表示数量减少，不能用倍数，只能用分数。" —— p.80

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-01 · 32px 画布里方形取 24px

`icon` · constraint · P1 · `the-icon-handbook`

**断言**：在 32px 画布上，方形图标的外接框取 24px（画布的 75–80%，取偶数），四周留 4px 内边距。

> "If the canvas size is 32px, sticking to a rough guideline of making a square 75&ndash;80% (whichever gives a even number)" —— p.72
> "will make it 24px, and give us an inner margin of 4px" —— p.72

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-02 · 方形要画得最小

`icon` · constraint · P1 · `the-icon-handbook`

**断言**：同一套图标里，方形要画成所有形状中最小的一个；不能因为画布是方的，就把方形填满。

> "Of all these shapes, the square needs to be the smallest." —— p.72

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-07 · 小尺寸是重画，不是缩小

`icon` · constraint · P1 · `the-icon-handbook`

**断言**：一个图标要给多个尺寸时，小尺寸版本要按该尺寸单独优化甚至重画，不能把大尺寸直接等比缩小交付。

> "We still need to specify optimised bitmaps for the smaller sizes to get the best quality" —— p.98
> "it will need to be tweaked or redrawn from scratch" —— p.43
> "with 3 pixels of padding on each side, which reduces the actual logo size to just 10px" —— p.43

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-08 · 小尺寸的直边压整像素

`icon` · constraint · P1 · `the-icon-handbook`

**断言**：小尺寸图标里，直边要压在整个像素上；跨在像素中间的边，导出后会发虚、发糊。

> "anything halfway will make the icon appear blurred" —— p.41

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-12 · 先移除，再判断要不要图标

`icon` · constraint · P1 · `the-icon-handbook`

**断言**：判断一个图标该不该留，第一步永远是把它去掉，看界面在没它时是否照样成立；只有确实强化内容或界面的图标才值得存在。

> "the first step is always to remove it and see if it works well enough without it" —— p.35

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-02 · 焦点顺序跟着源码顺序走

`a11y` · constraint · P1 · `inclusive-design-patterns`

**断言**：焦点顺序应当跟随源码顺序；用正整数 tabindex 显式排序在任何情况下都不被推荐。

> "Focus order should follow source order for logical keyboard operation." —— p.124
> "use of explicit tabindex ordering is not advised in any case." —— p.124

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-04 · 语言要声明在 html 上

`a11y` · constraint · P1 · `inclusive-design-patterns`

**断言**：页面要在 html 元素上声明内容语言，并且声明与正文实际语言一致。

> "Though frequently omitted, declaring a language for a web page could scarcely be more important." —— p.24
> "will not trigger the adoption of an appropriate synthetic voice profile when used with a screen reader" —— p.24

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-06 · 收起的元素不能还能 Tab 到

`a11y` · constraint · P1 · `inclusive-design-patterns`

**断言**：不可见的元素不供操作，因此不应留在可聚焦序列里；收起菜单时要把它的内容移出 Tab 序列。

> "Invisible elements are not for operation, so they should never be focusable." —— p.171

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-07 · 开合状态要写进标记

`a11y` · constraint · P1 · `inclusive-design-patterns`

**断言**：功能性控件的状态要进入可访问树：菜单按钮的开合要能被读屏明确播报「收起 / 展开」，只切换视觉状态不够。

> "Communicating the state of functional elements within web interfaces is an important part of making those interfaces inclusive of anyone using assistive technology" —— p.173
> "it prompts screen readers to explicitly announce “collapsed” (false) and “expanded” (true)" —— p.173

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-08 · 异步更新要说一声

`a11y` · constraint · P1 · `inclusive-design-patterns`

**断言**：异步拉取内容时，等待与完成状态要同时以非视觉方式播报，不能只靠一个转圈动画。

> "The trouble is, this is only determinable by sighted users." —— p.234
> "we can populate a live region with the message, “Please wait. Loading products.”" —— p.235

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-10 · 标签页只让当前项进 Tab 序列

`a11y` · constraint · P1 · `inclusive-design-patterns`

**断言**：正确行为的标签界面里始终只有一个选中的标签，它应当是唯一能用 Tab 键聚焦的标签；其余标签设 `tabindex="-1"`，只能用方向键选择。

> "In correctly behaving tab interfaces, there should always be one selected tab" —— p.298
> "This should be the only element focusable by the user with the Tab key." —— p.298

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-11 · 边打字边校验会打断读屏

`a11y` · constraint · P1 · `inclusive-design-patterns`

**断言**：实时校验只应在用户停止输入之后执行，不能在每次按键时都触发；否则读屏会被同一句错误反复打断。

> "We want to make sure the validate() function is only called when the user is idle." —— p.287
> "you put screen readers into 80’s remix mode" —— p.287

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-12 · 字段说明要和标签一起被念

`a11y` · constraint · P1 · `inclusive-design-patterns`

**断言**：与输入框相关的说明文字（格式要求、提示、错误原因）要以和标签相同的方式关联到该输入框，用 `aria-describedby` 指向说明元素的 id。

> "the description is connected much like the label." —— p.285
> "The only difference is in terms of order: the description is read last." —— p.285

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-15 · 会跳转的链接别标成按钮

`a11y` · constraint · P1 · `inclusive-design-patterns`

**断言**：行为是跳转的链接不应加 `role="button"`。

> "the link will be announced as a button in screen reader software" —— p.208
> "which has more visual purchase than a standard link but which does not resemble a button" —— p.209

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-18 · 错误提示放在提交按钮上方

`component` · constraint · P1 · `inclusive-design-patterns`

**断言**：表单提交失败时的整体错误提示区应放在提交按钮上方，而不是表单开头。

> "Since the submit button is where the user is looking and working, this does the best job of bringing the error to their attention." —— p.280

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-20 · 菜单要紧跟在按钮后面

`component` · constraint · P1 · `inclusive-design-patterns`

**断言**：被展开的菜单应当在源码顺序中紧接在切换按钮之后。

> "The menu is placed directly after the <button> in the source order" —— p.171

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-22 · 链接里的图片，alt 写去向

`a11y` · constraint · P1 · `inclusive-design-patterns`

**断言**：当图片是链接的唯一内容时，alt 应描述链接的去向或用途，而不是图片本身是什么。

> "the alternative text (alt value) should describe the purpose of the link, not the nature of the image." —— p.143

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-23 · 界面文字不要烙进图片

`a11y` · constraint · P1 · `inclusive-design-patterns`

**断言**：按钮、标题这类界面文字应当是真实文本，不要烘焙进背景图或其他图片里。

> "Since the button’s label of “Start” is in a background image as part of CSS’s presentation layer, this too is unavailable to assistive technologies." —— p.18
> "It’s also why the button is untranslatable into different languages, making it exclude international audiences." —— p.18

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-24 · 标题级别按结构定，不按视觉重要性

`a11y` · constraint · P1 · `inclusive-design-patterns`

**断言**：标题级别应由内容在大纲中的层级决定，不能按自己觉得这一段重不重要来挑；跳级会同时欺骗视觉与非视觉读者。

> "they choose a heading element which they believe best fits the perceived importance of the section it represents" —— p.79
> "This deceives both visual and non-visual readers because it breaks the perceived structure" —— p.79

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-29 · 行内链接不能只靠颜色区分

`a11y` · constraint · P1 · `inclusive-design-patterns`

**断言**：正文里的行内链接，不能只靠颜色与周围文字区分。

> "By differentiating inline links by color alone, some readers will not be able to pick them out from the surrounding text" —— p.59

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IMO-13 · 首屏图不许懒加载

`perf` · constraint · P1 · `image-optimization`

**断言**：不要懒加载首屏主图或关键图。只对首屏之外、需要滚动才会出现的图片做懒加载。

> "Avoid lazy-loading images that should appear in the viewport immediately. Use it for long lists of images: product shots, for example, or lists of user avatars." —— p.294

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MIM-14 · 一个概念只用一个名称

`copy` · constraint · P1 · `designing-with-the-mind-in-mind`

**断言**：同一个概念在全站只用一个名称；也不要让一个词同时指两件事。术语与概念必须严格一对一。

> "This means that terms and concepts should map strictly 1:1. Never use different terms for the same concept, or the same term for different concepts." —— Ch.16 / Many Factors Affect Learning

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MIM-17 · 0.1 秒内必须看到响应

`component` · constraint · P1 · `designing-with-the-mind-in-mind`

**断言**：任何点击、滚动或输入，都必须在**0.1 秒内**出现可见响应（按下态、忙碌指示、即时反馈）。不能等操作真正完成才给反馈。

> "If software waits longer than 0.1 second to show a response to a user’s action, the perception of cause and effect is broken: the software’s reaction will not seem to be a result of the user’s action." —— Ch.19 / We Have Time Requirements

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
