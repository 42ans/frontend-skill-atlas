# 复核批次 05/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## DSY-04 · 先判何时用，再谈视觉一致

`system` · suggestion · `design-systems`

**断言**：系统化基础元素时，先回答「什么时候该用它」：什么时候用某种按钮、什么时候改用链接、什么时候干脆不用按钮而直接点对象。视觉一致是这条的副产品，不是入口。

> "rather than focusing on making all buttons look consistent, we will first try to understand when to use a certain type of button, when to use a link instead of a button, and when not to use a button at all and instead click directly on the object." —— p.188

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DSY-10 · 模块之间也要定关系

`system` · suggestion · `design-systems`

**断言**：模块化系统不能只定义模块本身，还必须定义模块之间的关系：相对重要性（视觉响度）、在用户旅程中的角色、在整体构图里的层级。

> "we should focus not only on the modules, but also on the connections between them: the rules of how they relate to one another, their relative importance (such as visual loudness), their role in the overall user journey, their hierarchy in the overall composition." —— p.156

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DSY-13 · 通用模块过多会让设计平庸

`system` · suggestion · `design-systems`

**断言**：通用模块堆得太多，产出就是通用设计。过度追求可复用会把设计推向可预测的平庸——看上去哪里都适用，实际上哪里都不贴。

> "But too many generic modules lead to generic designs." —— p.197

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ETS-06 · 强调词不带标点

`typography` · suggestion · `the-elements-of-typographic-style`

**断言**：用加粗强调词句时，不要把紧随其后的标点一起加粗；让标点留在正文字体与字重里。

> "When boldface is used to emphasize words, it is usually best to leave the punctuation in the background, which is to say, in the basic text font." —— p.60

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ETS-07 · 以留白而非字号立威

`typography` · suggestion · `the-elements-of-typographic-style`

**断言**：标题与开篇不要靠加大字号撑场面，优先用克制的字号加上充足空白。体量感来自空白，而不是字的尺寸。

> "Big type, even huge type, can be beautiful and useful. But poise is usually far more important than size - and poise consists primarily of emptiness. Typographically, poise is made of white space." —— p.61

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ETS-08 · 有标题的首段顶格起排

`typography` · suggestion · `the-elements-of-typographic-style`

**断言**：已有标题宣告起点的正文块，应当从左边距顶格起排、不加首行缩进；首行缩进只用于没有被标题隔开的连续段落。

> "The simplest way of beginning any block of prose is to start from the margin, flush left, as this paragraph does." —— p.63

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ETS-10 · 先只用一个字体家族

`typography` · suggestion · `the-elements-of-typographic-style`

**断言**：排版先从单一字体家族里取层级（字重、字距、大小、大小写），不要一开始就混搭两三个无关字体。同一家族能同时给出变化与统一。

> "Most pages, and most entire documents, can be set perfectly well with only one family of type." —— p.102

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ETS-13 · 版心用上下限而非精算

`typography` · suggestion · `the-elements-of-typographic-style`

**断言**：给主内容区定宽时，用少数几个上下限来约束即可；不要把每个断点都精算成某个比例。读者感到的是整体呼应，多算出的精度通常在可感知范围之外。

> "Establishing the overall dimensions of the page is more a matter of limits and sums. In this realm, it is usually sufficient, and often it is better, if structural harmony is not so much enforced as implied." —— p.145

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ETS-14 · 页面比例如同音程选协和

`typography` · suggestion · `the-elements-of-typographic-style`

**断言**：定版式基准时，先取一个可命名的协和比例（如 2:3、3:5、5:8 或接近 1:1.618）作为起点，再据它派生栏宽与边距；不要随手沿用框架默认容器宽度。

> "The proportions of a page are like an interval in music. In a given context, some are consonant, others dissonant." —— p.160

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ETS-17 · 两端对齐按段落算，不按行算

`typography` · suggestion · `the-elements-of-typographic-style`

**断言**：判断断行应以整段为范围反复重算，而不是逐行贪心地把当前行填满。逐行对齐会让相邻行的字距忽宽忽窄，段落颜色出现斑驳。

> "Good justification is calculated paragraph by paragraph instead of line by line." —— p.192

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ETS-18 · 屏幕正文选低对比字体

`typography` · suggestion · `the-elements-of-typographic-style`

**断言**：屏幕上的连续正文应优先选低对比度、字身较大、字怀开放、字尾结实、配平板衬线或无衬线的字体；不要用高反差、纤细笔画的书籍体做正文。

> "Good text faces for the screen are therefore as a rule faces with low contrast, a large torso, open counters, sturdy terminals, and slab serifs or no serifs at all." —— p.193

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-02 · 填写提示放控件上方，别塞占位符

`component` · suggestion · `form-design-patterns`

**断言**：需要说明格式或填写要求时，把提示文本放在控件**上方**常驻，而不是塞进 placeholder。占位符在用户开始输入的那一刻就消失了。

> "So instead of using placeholders, it’s better to position hint text above the control like this:" —— p.25

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-04 · 错误信息要能被读屏就地念出

`a11y` · suggestion · `form-design-patterns`

**断言**：把字段级错误信息并入该字段的标签（或通过 `aria-describedby` 关联），让读屏用户在聚焦这个字段时就在上下文里听到错误，而不必返回页首去找摘要。

> "When the field is focused, screen reader users will hear the message in context, so they can freely move through the form without having to refer to the summary." —— p.59

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-08 · 复杂流程一页一事

`component` · suggestion · `form-design-patterns`

**断言**：复杂流程要拆成小块、每屏只做一件事，而不是把所有字段塞进一页。

> "One thing per page is about splitting up a complicated process into small chunks and placing them on screens of their own." —— p.72

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-11 · 优先用原生控件

`component` · suggestion · `form-design-patterns`

**断言**：能改样式就改样式，不要轻易自造控件。自造意味着把浏览器免费提供的行为整套重新实现一遍。

> "The problem with creating custom controls is that you have to reimplement all the behavior that is provided natively for free." —— p.89

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-18 · 搜索按钮写明检索范围

`copy` · suggestion · `form-design-patterns`

**断言**：搜索按钮的文案要说明检索范围。只搜商品就写「搜索商品」，而不是一个笼统的「搜索」。

> "If search only retrieves products, for example, then the button would be better labeled “Search products.”" —— p.271

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-09 · 抽屉里的多步流程要短

`component` · suggestion · `fluent2`

**断言**：抽屉可以承载多步任务，但应控制在两三步内；更长或更复杂的流程应换更专注的表面。

> "Drawers allow for multi-step tasks, but should be kept to two to three steps." —— Drawer / Behavior / Prolonged flows and multi-step tasks

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-12 · 菜单做动作，选择器收输入

`component` · suggestion · `fluent2`

**断言**：菜单项通常触发立即动作或把人带到新位置；需要收集输入（选一个值、多选）时，改用 select、dropdown 或 combobox。

> "Usually, the options in a menu initiate an immediate action or navigate someone to a new context." —— Menu / Menu Preview

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-14 · 等待不到一秒就别闪指示器

`component` · suggestion · `fluent2`

**断言**：等待不到一秒不显示指示器；一到三秒用 spinner；超过三秒改用进度条，或给一句说明进程仍在进行的文案。

> "If the wait is less than one second, don’t show an indicator as the flash on the screen may be confusing to users. For waits between one and three seconds, a spinner is appropriate." —— Wait UX / Behavior / Timing thresholds
> "If the wait exceeds three seconds, switch to a progress bar or display a content string to reassure users that the process is active." —— Wait UX / Behavior / Timing thresholds
> "If you show a spinner/skeleton, add a short show-delay (~150–300 ms) & a minimum visible time (~300–500 ms) to avoid flicker on fast responses." —— README.md / Interactions

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-15 · 加载标签要说清在做什么

`component` · suggestion · `fluent2`

**断言**：Spinner 标签要具体到正在发生的事，最好复用触发它的动作词；保持简短（英文原句给三词以内）并以省略号结尾，不要只写「加载中」。

> "Be as specific as possible about what’s happening. If possible, reflect the action word that triggered the spinner." —— Spinner / Content
> "Use short, -ing verbs for spinner labels. Keep it brief—three words or less—and end with an ellipsis to communicate the process is ongoing." —— Spinner / Content
> "If it’s not possible to be specific about what’s happening, avoid vague words, like “loading” or “authenticating.”" —— Spinner / Content
> "Ellipsis (`…`) for options opening follow-ups" —— AGENTS.md / Feedback

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-19 · 对话框留给需要决策的时刻

`component` · suggestion · `fluent2`

**断言**：对话框是叠在当前流程上的补充浮层：要么提供额外交互，要么要求用户先做完一个动作才能继续。

> "A dialog is a supplemental surface that can provide helpful interactions or require someone to take an action before they can continue their task, like confirming a deletion." —— Fluent 2 — Dialog

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-21 · 一屏只留一个主要按钮

`component` · suggestion · `fluent2`

**断言**：一个布局里只放一个主要按钮，留给最重要的动作；其余动作改用次要或轻量样式。

> "Only use one primary button in a layout for the most important action." —— Fluent 2 — Button

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-22 · 需要持续注意的状态别用自动消失的提示

`component` · suggestion · `fluent2`

**断言**：页面级的活动或状态信息用 MessageBar 承载；只有时间敏感、且来自别处的通知，才交给会自动消失的 toast。

> "If the message is time-sensitive, but relates to an activity or status from a different location, try a toast notification instead." —— Fluent 2 — MessageBar

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-24 · 深色主题要连饱和度一起调

`color` · suggestion · `fluent2`

**断言**：深色模式下，共享色板的颜色要在饱和度与亮度上一起调整，目的是减轻眼睛疲劳。

> "In dark mode, the colors of the shared palette shift in saturation and brightness to reduce eye strain" —— Color / Shared palette

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-27 · 选中态用填充图标区分

`icon` · suggestion · `fluent2`

**断言**：填充（filled）主题的图标用于突出选中状态。

> "Filled theme icons are used for highlighting selected states" —— Iconography / Themes

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-34 · 八成的界面复用平台原生件

`system` · suggestion · `fluent2`

**断言**：界面大约八成复用平台原生的组件与模式，把精力集中到少数有签名感的体验上。

> "reuse native platform components and patterns 80% of the time, focusing our energy on signature experiences instead." —— Design principles / Platform adaptation

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-42 · 图形居中、文字左对齐

`layout` · suggestion · `fluent2`

**断言**：把图形与内容组合在一起时，图形在容器里居中，文字左对齐。

> "A good tip when combining objects with content is to align objects centrally and to align text left." —— Layout / Object alignment

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FORM-01 · 能不做表单就不做

`component` · suggestion · `designing-interfaces`

**断言**：填表几乎从不是用户的目标；只要有办法不让用户经过这张表单就完成事务，就把表单整个去掉。

> "If there’s any way to finish the transaction without making the user go through that form at all, get rid of it altogether." —— p.30

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FORM-02 · 让错误不可能发生

`component` · suggestion · `about-face-4`

**断言**：消除错误消息最好的办法是让用户根本不可能进入错误状态，而不是等出错之后再弹一条提示。

> "Making it impossible for users to make errors is the best way to eliminate error messages." —— p.674

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FORM-03 · 应用知道就自己填

`component` · suggestion · `about-face-4`

**断言**：如果应用已经知道用户必须输入什么，就应该自己填进去，而不是弹一条「请输入 xxx」让用户照抄。

> "Why can’t the application, if it knows what the user must type, just enter xyz by itself and save the user the tongue-lashing?" —— p.675

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
