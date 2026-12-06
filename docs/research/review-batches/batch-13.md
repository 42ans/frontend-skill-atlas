# 复核批次 13/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## A11Y-06 · 多步流程要能回看已填内容

`a11y` · constraint · P1 · `accessibility-for-everyone`

**断言**：多步表单要允许用户回到前面的步骤、查看自己先前输入的内容，而不只是提供一个「上一步」。

> "Allow people to retrace their steps to review what they’ve entered earlier." —— p.65

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## AF4-01 · 选中态必须一眼可辨

`component` · constraint · P1 · `about-face-4`

**断言**：被选中的对象必须清晰、醒目地被标示出来，让用户直接看出当前选的是哪些。

> "Selected objects must be clearly, boldly indicated as such to users." —— p.510

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-01 · 模态对话框关掉后焦点要回到原处

`a11y` · constraint · P1 · `wai-aria-apg`

**断言**：模态对话框打开时焦点移入其中，关闭后焦点回到打开它的那个元素。

> "When a dialog closes, focus returns to the element that invoked the dialog unless either:" —— APG — Dialog (Modal) Pattern
> "When a dialog opens, focus moves to an element inside the dialog." —— APG — Dialog (Modal) Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-02 · 模态对话框按 Esc 必须能关

`a11y` · constraint · P1 · `wai-aria-apg`

**断言**：模态对话框打开时，按 Escape 键必须能关闭它。

> "<kbd>Escape</kbd>: Closes the dialog." —— APG — Dialog (Modal) Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-03 · 标签页用方向键切换，不用 Tab 逐个走

`a11y` · constraint · P1 · `wai-aria-apg`

**断言**：标签栏内用左右方向键在标签间移动；Tab 键离开标签栏，焦点落到页面 tab 顺序的下一个元素（通常是标签面板）。

> "<kbd>Left Arrow</kbd>: moves focus to the previous tab. If focus is on the first tab, moves focus to the last tab." —— APG — Tabs Pattern
> "When the tab list contains the focus, moves focus to the next element in the page tab sequence outside the tablist, which is the tabpanel unless the first element containing meaningful content inside the tabpanel is focusable." —— APG — Tabs Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-04 · 下拉展开状态要写进 aria-expanded

`a11y` · constraint · P1 · `wai-aria-apg`

**断言**：组合框展开时 `aria-expanded` 为 `true`，收起时为 `false`。

> "When the popup element is visible, <code>aria-expanded</code> is set to <code>true</code>." —— APG — Combobox Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-05 · 菜单按钮打开后焦点要进第一项

`a11y` · constraint · P1 · `wai-aria-apg`

**断言**：菜单按钮用 Enter/Space 打开菜单并把焦点移到第一项，Escape 关闭。

> "<kbd>Enter</kbd>: opens the menu and places focus on the first menu item." —— APG — Menu Button Pattern
> "Space</kbd>: Opens the menu and places focus on the first menu item." —— APG — Menu Button Pattern
> "Escape</kbd>: Close the menu that contains focus and return focus to the element or context, e.g., menu button or parent <code>menuitem</code>, from which the menu was opened." —— APG — Menu and Menubar Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-07 · 单选组整组只占一个 Tab 停靠点

`a11y` · constraint · P1 · `wai-aria-apg`

**断言**：Tab 与 Shift+Tab 把焦点移进、移出整个单选组；组内已有选中项时，焦点落在那一项上。

> "<kbd>Tab</kbd> and <kbd>Shift</kbd> + <kbd>Tab</kbd>: Move focus into and out of the radio group." —— APG — Radio Group Pattern
> "If a radio button is checked, focus is set on the checked button." —— APG — Radio Group Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-08 · 手风琴标题里只能有一个按钮

`a11y` · constraint · P1 · `wai-aria-apg`

**断言**：手风琴每个标题的文字装在一个具有 button 角色的元素里；这个标题元素内部只放这一个按钮。

> "The <code>button</code> element is the only element inside the <code>heading</code> element." —— APG — Accordion Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-09 · 空格键要能切换列表项的选中状态

`a11y` · constraint · P1 · `wai-aria-apg`

**断言**：焦点在列表的某一项上时，按空格键切换这一项的选中状态。

> "<kbd>Space</kbd>: changes the selection state of the focused option." —— APG — Listbox Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-10 · 焦点和选中是两个状态，不能合并

`a11y` · constraint · P1 · `wai-aria-apg`

**断言**：DOM 焦点（当前 `activeElement`）与选中状态是功能上分开的两件事：焦点落在哪一项、选中了哪一项，可以不是同一项。

> "DOM focus (the active element) is functionally distinct from the selected state." —— APG — Listbox Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-12 · 微调框的 aria-valuenow 要跟着值走

`a11y` · constraint · P1 · `wai-aria-apg`

**断言**：`role="spinbutton"` 的元素上，`aria-valuenow` 是一个十进制数，并且代表此刻的实际值。

> "property set to a decimal value representing the current value of the spinbutton." —— APG — Spinbutton Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-13 · 微调框上方向键要能加值

`a11y` · constraint · P1 · `wai-aria-apg`

**断言**：焦点在微调框上时，按 Up Arrow 让当前值增大。

> "<kbd>Up Arrow</kbd>: Increases the value." —— APG — Spinbutton Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-16 · 网格的每个单元格都要能接住焦点

`a11y` · constraint · P1 · `wai-aria-apg`

**断言**：网格里每个单元格，要么自身可聚焦，要么包含一个可聚焦元素；单元格内容是只读文本还是可编辑控件，都按同一条办。

> "In a grid, every cell contains a focusable element or is itself focusable, regardless of whether the cell content is editable or interactive." —— APG — Grid Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-17 · 网格在 Tab 序列里只占一个停靠点

`a11y` · constraint · P1 · `wai-aria-apg`

**断言**：网格这个复合控件里，只有一个可聚焦元素留在页面的 Tab 序列中。

> "Only one of the focusable elements contained by the grid is included in the page tab sequence." —— APG — Grid Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-18 · 收起的手风琴面板不能留下可聚焦内容

`a11y` · constraint · P1 · `wai-aria-apg`

**断言**：手风琴里的所有可聚焦元素都在页面的 Tab 序列里，Tab 把焦点移到下一个可聚焦元素——手风琴不截断、不循环、不吞掉这一步。

> "<kbd>Tab</kbd>: Moves focus to the next focusable element; all focusable elements in the accordion are included in the page <kbd>Tab</kbd> sequence." —— APG — Accordion Pattern

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-23 · 同角色元素不能同名

`a11y` · constraint · P1 · `wai-aria-apg`

**断言**：同一角色的多个元素，名字要各不相同；只有它们确实是同一个东西时，才可以共用一个名字。

> "Create unique names for elements with the same role unless the elements are actually identical." —— APG — Composing Effective and User-friendly Accessible Names

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-24 · 用名字盖住，子内容就没了

`a11y` · constraint · P1 · `wai-aria-apg`

**断言**：支持「用子内容当名字」的角色，一旦改用 `aria-label` 或 `aria-labelledby` 命名，里面的内容和后代就对辅助技术隐藏了。

> "content contained in the element and its descendants is hidden from assistive technology users" —— APG — Naming with Child Content

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ATOM-01 · 改动先算系统影响面

`system` · constraint · P1 · `atomic-design`

**断言**：问题通常在应用层被发现，但动手前必须先退一步算清这次改动对整个设计系统的影响，再决定是改系统里的模式，还是只改这一页。

> "consider how any improvements, client requests, feature additions, and iterations affect the overall system" —— p.129

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ATOM-02 · 破相回源头层修

`system` · constraint · P1 · `atomic-design`

**断言**：在页面里被真实内容撑破的组件，要回到更原子的那一层去修，而不是在这一页给它打补丁。

> "we would need to address that broken behavior at a more atomic level" —— p.46

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ATOM-03 · 新组件先按一次性处理

`system` · constraint · P1 · `atomic-design`

**断言**：新组件进系统库之前，必须先回答一个问题：这是一次性需求，还是别的应用也用得上；答不上就先不进库。

> "It's worth asking if this is a one-off situation or something that can be leveraged in other applications." —— p.143
> "Perhaps you may want to assume a one-off until a different team encounters a similar use case." —— p.143

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ATOM-04 · 删组件要给过渡

`system` · constraint · P1 · `atomic-design`

**断言**：从系统里移除组件不能直接拿掉：先给弃用信号，并指定一个替代，让还在用它的人有时间迁走。

> "how do you remove patterns from the design system without pulling the rug out from under people" —— p.144
> "Having a plan for deprecating patterns is a great idea." —— p.144

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ATOM-11 · 组件条目要写组成与用处

`system` · constraint · P1 · `atomic-design`

**断言**：系统里每个组件的条目都要能回答两件事：它由哪些模式组成，以及它在哪些页面、哪些应用里被使用。

> "most pattern libraries out in the wild don't provide any hints as to when, how, and where their components get used" —— p.30
> "Providing contextual information, like which patterns make up a particular component, as well as where that component is used." —— p.75

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ATOM-15 · 命名不绑位置与内容

`system` · constraint · P1 · `atomic-design`

**断言**：组件名不绑定它所在的位置，也不绑定它装的内容：叫什么由结构决定，不叫「首页轮播」或「商品卡片」。

> "The more agnostic pattern names are, the more versatile and reusable they become." —— p.163
> "naming things in this manner immediately limits what type of content can live inside it" —— p.163

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-03 · 不要用波浪断口截断条形

`dataviz` · constraint · P1 · `better-data-visualizations`

**断言**：不要用波浪断口（squiggle）截掉条形的一段来放大差异：断点放在哪里完全由作图者随意决定，没有任何依据。

> "Chopping the lengths of the bars is completely arbitrary—I can place those squiggly lines wherever I like to zoom in on the other differences." —— p.86

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-01 · 中文正文两端对齐

`typography` · constraint · P1 · `clreq`

**断言**：中文正文原则上应两端对齐；「左齐右不齐」在西文里是常规选项，在中文书籍正文里是少见的例外。

> "the body text in Chinese books are rarely left-aligned, and instead should be justified" —— 6.2.2.1 Necessity for line adjustment（p.86）

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-02 · 中文对齐不只是调词距

`typography` · constraint · P1 · `clreq`

**断言**：中文两端对齐可调的地方不止词距——词距、中西间距、标点宽度、字距都在可调范围；照搬「调词距」这一招会失真。

> "there are more options for line justification when it comes to Chinese typesetting" —— 6.2.2.1 Necessity for line adjustment（p.86）

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-03 · 先挤压，挤不动才拉伸

`typography` · constraint · P1 · `clreq`

**断言**：行内调整的顺序是先挤压、后拉伸：为了让版面紧凑易读，先做空间压缩；压缩不足以达到行长，才在可接受处加空。

> "the guiding principle is to attempt to implement space reduction first" —— 6.2.2.2 Reduction and expansion of inter-character spacing（p.87）

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-08 · 段首缩两个字

`typography` · constraint · P1 · `clreq`

**断言**：中文出版品的段首缩排以两个汉字的空间为标准；多栏排版、每栏字数很少时可改为缩一个字。

> "Chinese publications usually apply 2-em wide first-line indents." —— 6.2.1.1 First-line indents（p.79）

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-09 · 中文段间不加间距

`typography` · constraint · P1 · `clreq`

**断言**：中文书籍排版中各段落之间不加间距；前段末行、后段首行与段内行距保持一致。

> "there is no extra spacing between paragraphs in Chinese books" —— 6.2.1.1 First-line indents（p.80）

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
