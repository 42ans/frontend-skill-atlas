# 复核批次 18/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## USWDS-09 · 别替用户把焦点挪到下一格

`a11y` · constraint · P1 · `uswds`

**断言**：不要用 JavaScript 在字段填满后自动把焦点移到下一格。

> "Do not use JavaScript to auto advance the focus from one field to the next." —— USWDS / Memorable date

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## USWDS-10 · 不能改的值用只读，不用禁用

`a11y` · constraint · P1 · `uswds`

**断言**：表单里的值尽量保持可用；确实不能改时用只读而不是 `disabled`，并写清为什么不能改。

> "Avoid disabled states, especially for text inputs." —— USWDS / Form
> "Use read-only behavior when users need to review or copy a value." —— USWDS / Text input

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## USWDS-12 · 提示的第一句要说明它是什么

`copy` · constraint · P1 · `uswds`

**断言**：提示（alert）的文字要从描述类型的词开始——「错误」「警告」「已保存」这类——让人不靠颜色和图标也能判断它是什么。

> "Specify the type of alert in the first word of its text." —— USWDS / Alert

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## USWDS-13 · 问「曾用名」，不问「婚前姓」

`copy` · constraint · P1 · `uswds`

**断言**：需要旧姓名时，字段叫「曾用名」，不要叫「婚前姓」。

> "Do not ask for maiden name. Women are not the only ones who change their names." —— USWDS / Name

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-01 · 画出来的尺寸要跟数值成正比

`dataviz` · constraint · P1 · `the-visual-display-of-quantitative-information`

**断言**：图形表面上量出来的物理尺寸，应与它所代表的数值成正比。

> "as physically measured on the surface of the graphic itself, should be directly proportional to the numerical quantities represented" —— p.53

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-02 · 编码维度不超过数据的维度

`dataviz` · constraint · P1 · `the-visual-display-of-quantitative-information`

**断言**：图里承载变量的维度数，不应超过数据本身的维度数。

> "The number of information-carrying (variable) dimensions depicted should not exceed the number of dimensions in the data." —— p.68

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-03 · 面积编码不能同时改宽高

`dataviz` · constraint · P1 · `the-visual-display-of-quantitative-information`

**断言**：用面积表示一维数据时，随数值同时改动宽和高两个维度，是把面积读错的初级错误。

> "make the elementary mistake of varying both dimensions simultaneously in response to changes in one-dimensional data" —— p.67

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-04 · 横纵同时拉伸，失真会相乘

`dataviz` · constraint · P1 · `the-visual-display-of-quantitative-information`

**断言**：同一张图里横、纵两个尺度同时被拉伸时，失真的效果会相乘，而不是相加。

> "As the two scales shift simultaneously, the distortion takes on multiplicative force." —— p.58

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-05 · 柱底不落在零，负值会被藏起来

`dataviz` · constraint · P1 · `the-visual-display-of-quantitative-information`

**断言**：柱状图的底端不画在零、而画在某个负值处，负的数值就被条形遮住了。

> "a negative income in 1970, which is disguised by having the bars begin at the bottom at approximately minus $4,200,000" —— p.51

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-14 · 别给数据加假透视

`dataviz` · constraint · P1 · `the-visual-display-of-quantitative-information`

**断言**：给数据结构加上假透视，会把许多图形搞得杂乱。

> "The addition of a fake perspective to the data structure clutters many graphics." —— p.113

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-15 · 别把用户的东西叫「我的」

`copy` · constraint · P1 · `conversational-design`

**断言**：界面不把用户的东西挂上「我的」：「我的电脑」「我的音乐」这类命名没有强化所有权与能动性，反而显得冒昧、疏离。

> "Instead of reinforcing a sense of ownership and agency, this feels presumptuous and alienating." —— p.109

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WCAG-01 · 可点目标至少容得下 24×24

`a11y` · constraint · P1 · `wcag`

**断言**：每个可点目标至少要容得下一个 24×24 CSS 像素的方块；装不下时按间距例外处理（见 WCAG-02），但「小到点不中」不能是默认状态。

> "Users with dexterity limitations and those who have difficulty with fine motor movement find it difficult to accurately activate small targets when there are other targets that are too close." —— SC 2.5.8 Target Size (Minimum)
> "the Working Group settled on the smaller measure of 24 by 24 CSS pixels" —— SC 2.5.8 Target Size (Minimum)
> "require onscreen objects to be large enough that they can be activated easily with fingers" —— p.539

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WCAG-03 · 文字放大到 200% 不能丢内容

`a11y` · constraint · P1 · `wcag`

**断言**：文本（含文字型控件与标签）必须能被放大到 200%——两倍宽、两倍高——并且放大后不丢内容、不丢功能；100% 到 200% 之间的每一档增量也必须成立。

> "Content satisfies the success criterion if it can be scaled up to 200% using at least one text scaling mechanism supported by user agents." —— SC 1.4.4 Resize Text
> "authors must ensure that there is no loss of content or functionality at these incremental steps" —— SC 1.4.4 Resize Text

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WCAG-04 · 窄到 320 像素时只朝一个方向滚

`a11y` · constraint · P1 · `wcag`

**断言**：在相当于 320 CSS 像素宽的视口里（桌面端 400% 缩放），除「必须二维布局」的区块之外，内容必须重排成只需单向滚动；页面级出现横向滚动条本身就是失败信号。

> "The intent of this success criterion is to let users enlarge text and other related content without having to scroll in two dimensions to read." —— SC 1.4.10 Reflow
> "This criterion requires non-excepted sections of content that are written in horizontal languages reflow when narrowed to a width equivalent to 320 CSS pixels." —— SC 1.4.10 Reflow

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WCAG-05 · 用户改行距字距后内容不能被切

`a11y` · constraint · P1 · `wcag`

**断言**：用户把行高、段距、字距、词距覆盖成规范给的四个下限、且不改其他样式时，内容与功能都不能丢：文字不能被裁掉，也不能压到别的元素上。

> "no loss of content or functionality occurs by setting all of the following and by changing no other style property" —— SC 1.4.12 Text Spacing
> "Content is not required to use these text spacing values." —— SC 1.4.12 Text Spacing
> "Line height (line spacing) to at least 1.5 times the font size" —— SC 1.4.12 Text Spacing

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WCAG-06 · 悬停才停住的动效不算暂停

`a11y` · constraint · P1 · `wcag`

**断言**：自动开始的移动、闪烁、滚动、自动更新内容若持续超过五秒且与别的内容并行，必须给用户一个真正的暂停机制：按下之后能腾出手和焦点去做别的事。做成「指针悬停或焦点停留时才停、一移开就继续跑」不算暂停机制。

> "it must provide the user with a means to pause that does not tie up the user or the focus so that the page cannot be used" —— SC 2.2.2 Pause, Stop, Hide
> "because it makes the page unusable in the process and would not meet this SC" —— SC 2.2.2 Pause, Stop, Hide

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WCAG-09 · 错误要用文字点名字段

`a11y` · constraint · P1 · `wcag`

**断言**：提交失败时，错误必须以**文字**说明，并指出出错的是哪一项、错在什么地方：是必填项没填，还是值越出了允许的格式或范围。只把表单重新显示一遍、只在视觉上换个颜色或描个边，都不满足。

> "In the case of an unsuccessful form submission, it is not sufficient to only re-display the form without providing any hint that the submission failed." —— SC 3.3.1 Error Identification
> "This SC requires that users be provided with information about the nature of the error, including the identity of the item in error." —— SC 3.3.1 Error Identification

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WCAG-13 · 状态消息不抢焦点也要被念出来

`a11y` · constraint · P1 · `wcag`

**断言**：不抢焦点的状态消息（结果数量、加入购物车、保存成功、错误汇总、进度、「正在处理」）必须以程序可判定的方式暴露，例如状态角色或 live region；而且整句要作为状态文本—只把变化的数字塞进去，读屏可能只念一个「三」。

> "The intent of this success criterion is to make users aware of important changes in content that are not given focus, and to do so in a way that doesn't unnecessarily interrupt their work." —— SC 4.1.3 Status Messages

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## A11Y-12 · 自动测试只覆盖能程序化的部分

`a11y` · constraint · P2 · `accessibility-for-everyone`

**断言**：自动化可及性测试只覆盖能被程序验证的那部分：许多 WCAG 条款关乎用户体验，验证器之后仍需由理解项目情境的人做整体评估。

> "not all WCAG criteria can be programmatically verified, since many criteria focus on user experience." —— p.107
> "before a human who understands the context of your project makes a full assessment" —— p.111

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## A11Y-13 · 读屏与键盘分开测，也要一起测

`a11y` · constraint · P2 · `accessibility-for-everyone`

**断言**：不能假设用屏幕阅读器的人就在用键盘：读屏的输出与键盘的输入要分开测，也要合起来测。

> "Screen reader output and keyboard input should be tested both together and separately." —— p.114

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## A11Y-14 · 测试者要熟悉他所用的辅助技术

`a11y` · constraint · P2 · `accessibility-for-everyone`

**断言**：做可及性测试要选熟悉所用辅助技术的人；否则测出来的是他们用读屏或键盘的熟练度，而不是产品的可用性。

> "that way you’re testing the usability of your product, not their comfort with screen readers or keyboard navigation" —— p.115

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-11 · 列表的选中状态只能用一种写法

`a11y` · constraint · P2 · `wai-aria-apg`

**断言**：列表用 `aria-selected` 表示选中态时，任何选项上都不再出现 `aria-checked`。

> "If the selection state is indicated with <code>aria-selected</code>, then <code>aria-checked</code> is not specified for any options." —— APG — Listbox Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-14 · 树的上下方向键只移焦点不展开

`a11y` · constraint · P2 · `wai-aria-apg`

**断言**：树的上下方向键只把焦点移到相邻的可聚焦节点，移动焦点本身不展开、也不收起任何节点。

> "<kbd>Down Arrow</kbd>: Moves focus to the next node that is focusable without opening or closing a node." —— APG — Tree View Pattern
> "<kbd>Up Arrow</kbd>: Moves focus to the previous node that is focusable without opening or closing a node." —— APG — Tree View Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-15 · 树里焦点和选中要能看出是两处

`a11y` · constraint · P2 · `wai-aria-apg`

**断言**：树的视觉设计要能区分两件事：哪些节点是被选中的，哪一个节点当前拥有焦点。

> "It is important that the visual design distinguish between items that are selected and the item that has focus." —— APG — Tree View Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-19 · 微调时焦点留在输入框里

`a11y` · constraint · P2 · `wai-aria-apg`

**断言**：操作微调框的整个过程里，焦点留在文本框内，不因为按了加减按钮就搬到按钮上。

> "Focus remains on the text field during operation." —— APG — Spinbutton Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-20 · 名字用界面上的可见文字

`a11y` · constraint · P2 · `wai-aria-apg`

**断言**：界面上有能当名字的可见文字时，就用这段文字当可访问名称。

> "When a user interface includes visible text that could be used to provide an appropriate accessible name, using the visible text for the accessible name simplifies maintenance, prevents bugs, and reduces language translation requirements." —— APG — Rule 2: Prefer Visible Text

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-21 · 引用名压过其他命名来源

`a11y` · constraint · P2 · `wai-aria-apg`

**断言**：同一个元素上，`aria-labelledby` 给出的名称优先于其他命名来源。

> "It has the highest precedence when browsers calculate accessible names" —— APG — Naming with Referenced Content Via aria-labelledby

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-22 · 名字里不写角色名

`a11y` · constraint · P2 · `wai-aria-apg`

**断言**：名称里不要出现角色名（button、navigation、image 这类词）。

> "Do NOT include a WAI-ARIA role name in the accessible name." —— APG — Composing Effective and User-friendly Accessible Names

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-25 · 说明放描述，别塞名字

`a11y` · constraint · P2 · `wai-aria-apg`

**断言**：元素需要挂额外说明（比如输入框要什么格式）时，这份信息由描述承载。

> "Authors supply a description when there is a need to associate additional information with an element, such as instructions or format requirements for an input field." —— APG — What ARE Accessible Names and Descriptions?

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-26 · 同类地标要分别命名

`a11y` · constraint · P2 · `wai-aria-apg`

**断言**：同一种地标在一页里出现多次时，每个实例都要有各自不同的标签。

> "If a specific landmark role is used more than once on a page, provide each instance of that landmark with a unique label." —— APG — General Principles of Landmark Design › Step 3: Label areas

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
