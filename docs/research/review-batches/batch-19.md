# 复核批次 19/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## APG-27 · 每张幻灯片要有名字

`a11y` · constraint · P2 · `wai-aria-apg`

**断言**：每张幻灯片要有能认出它内容的名称；取不到这样的名字时，可以用「第几张、共几张」这组数字顶上。

> "If unique names that identify the slide content are not available, a number and set size can serve as a meaningful alternative" —— APG — WAI-ARIA Roles, States, and Properties › Basic carousel elements

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## APG-28 · 网格用现成的标签元素

`a11y` · constraint · P2 · `wai-aria-apg`

**断言**：页面上已经有元素在给网格当标签时，网格的名字就指向那个元素。

> "If there is an element in the user interface that serves as a label for the grid" —— APG — WAI-ARIA Roles, States, and Properties

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-06 · 堆叠条内段不能跨类比较

`dataviz` · constraint · P2 · `better-data-visualizations`

**断言**：不要拿堆叠条内部的各段做跨类比较。它们不在同一基线上，长度不可比；要比较就拆图。

> "One way to address the changing baseline is to break the graph apart so that each series sits on its own vertical baseline. This is a small multiples graph, arranged side by side." —— p.103

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-07 · 中性项别放在中线

`dataviz` · constraint · P2 · `better-data-visualizations`

**断言**：分歧条形图（左右分列正反意见）里，不要把「中性 / 无意见」这一项放在中央基线上。

> "Placing the neutral category in the middle of the chart along the vertical baseline creates a misalignment between the two groups and implies the neutral responses are split between the two sentiments." —— p.110

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-09 · 点图会抹平逐年起伏

`dataviz` · constraint · P2 · `better-data-visualizations`

**断言**：首末两点的点图是摘要图，中间年份不显示。若中间数据逐年波动剧烈，不要用它——它会把波动抹平成一个平缓趋势。

> "If the data between the two dots generally move in the same direction, a dot plot is sufficient. But if the data contain sharp variations year by year, a dot plot will obscure that pattern (as it also does for bar charts)." —— p.115

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-11 · 轴端别正好贴住极值

`dataviz` · constraint · P2 · `better-data-visualizations`

**断言**：折线可以非零起轴，但不要让轴的端点正好落在数据的最大或最小值上。

> "the axis does not start at zero and either the top or bottom value equals the minimum or maximum data value" —— p.153

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-15 · 面积图必须从零起

`dataviz` · constraint · P2 · `better-data-visualizations`

**断言**：面积图的纵轴必须从零开始。

> "You might think of the area chart as a bar chart where the bars have infinitely thin widths and thus, as we saw in the previous chapter, the vertical axis should always start at zero." —— p.172

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-16 · 分箱宽度本身就是结论

`dataviz` · constraint · P2 · `better-data-visualizations`

**断言**：直方图的分箱宽度不是格式细节，它是结论的一部分：分箱太宽会掩盖分布里的细节，太窄又看不出整体形状。

> "A key consideration in creating a histogram is how wide to set the bins. Bins that are too wide may hide patterns in the distribution, while bins that are too narrow may obscure the overall shape of the distribution." —— p.196

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-18 · 地图连续量用单色阶

`dataviz` · constraint · P2 · `better-data-visualizations`

**断言**：地图上的连续量用浅到深的单色阶。只有需要比较中点上下两侧时（如人均 GDP 高于/低于平均值），发散色阶才成立。

> "Unless we are comparing per capita GDP above and below some midpoint number, such as the average GDP, the diverging color palette is a bad choice. Instead, we should follow what has become a simple standard of lighter colors to darker colors." —— p.235

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-20 · 别用一对饼图比变化

`dataviz` · constraint · P2 · `better-data-visualizations`

**断言**：不要用一对饼图比较两组构成的变化——哪怕切片很少。

> "I recommend avoiding using pairs of pie charts, even when they show only a few slices. The reader must look back and forth between the two pie charts to see whether the values of the different groups changed." —— p.307

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-21 · 饼图最多四片

`dataviz` · constraint · P2 · `better-data-visualizations`

**断言**：饼图的切片最多四片。五片已经过多，再多读者就读不懂了。

> "Especially avoid pie charts that show too many slices. Five is already too many—more becomes incomprehensible." —— p.307

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLR-03 · 主色相只取一到三种

`color` · constraint · P2 · `designing-interfaces`

**断言**：界面的主色相不超过三种，再多就分不出主次。

> "Choose one, two, or at most three major color hues to use in the interface." —— p.532

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-05 · 两字宽标点是一个整体

`typography` · constraint · P2 · `clreq`

**断言**：占两个汉字宽的标点（乙式括号、破折号、省略号）应视为一个整体，不拆到两行；但多个这样的标点连排时，允许把它们拆开。

> "The following punctuation marks should be considered as one unit and take up 2 em of space." —— 6.1.2.1 Punctuation marks（p.76）

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-06 · 数字和百分号不许拆行

`typography` · constraint · P2 · `clreq`

**断言**：百分号、千分号、度数符号（°、℃、℉）与其前面的阿拉伯数字之间不能断行。

> "The percent sign (%), thousandth sign (‰), degree symbol (°, ℃, ℉) and the European numerals preceding them cannot be separated into two lines." —— 6.1.2.2 Digits and their prefix and suffix（p.76）

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-11 · 行末全角标点收成半字宽

`typography` · constraint · P2 · `clreq`

**断言**：占一个字的全角标点排在行末时，应缩掉末侧半个字，只占半字宽（原文引 GB/T 15834—2011 的 5.1.10）。

> "if a full-width punctuation occurs at the end of a line, it should take up 1/2 em for a more pleasing aesthetic" —— 6.2.2.3 Procedures for inter-character spacing reduction（p.88）

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-16 · 常规排版不用 ruby 标音

`typography` · constraint · P2 · `clreq`

**断言**：中文常规排版没有用 ruby 标音的习惯，连生僻字也几乎不标；要标也只是行内括号。

> "it is not regular practice in Chinese layout to use ruby for pronunciation outside these educational contexts" —— 5.5.1.1 Indicating the pronunciation for Han characters（p.49）

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-19 · 拉伸从默认值起，同行等量

`typography` · constraint · P2 · `clreq`

**断言**：行内需要拉开时，中西间距从默认宽度开始加；同一行里有多处中西交界，要按同样的量处理，最多到半个汉字宽。

> "The spacing between Chinese and Western text within a line should be expanded starting from the default width" —— p.91
> "If there are multiple instances within a single line, they should be adjusted in the same way, up to a maximum of half the width of a Han character." —— p.91

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-22 · 拉丁字母与数字交给排版引擎

`typography` · constraint · P2 · `clreq`

**断言**：现今的排版引擎可以按需处理比例字体或等宽字体，文本不必再退回用全角 ASCII 的拉丁字母与数字。

> "Nowadays, typesetting engines allow for proportional or monospace fonts, as required, rather than forcing the user to resort to the old fullwidth blocks" —— p.22

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-02 · 折线不必从零起

`dataviz` · constraint · P2 · `storytelling-with-data`

**断言**：零基线这条规则不适用于折线图。折线读的是点在空间中的相对位置，不是从基线量起的长度，所以可以用非零基线。

> "Note that this rule does not apply to line graphs." —— p.68

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-08 · 去掉轴标签的尾零

`dataviz` · constraint · P2 · `storytelling-with-data`

**断言**：轴标签末尾的零没有信息量，只让数字看起来更复杂，应当去掉。

> "they carry no informative value, and yet make the numbers look more complicated than they are" —— p.111

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-19 · 换色就是换信号

`dataviz` · constraint · P2 · `storytelling-with-data`

**断言**：同一套图里配色保持不变；只有真要让读者读出「变了」时才换颜色。

> "A change in colors signals just that—a change." —— p.136

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DS-02 · 不凑三段式排比

`copy` · constraint · P2 · `humanizer`

**断言**：文案把卖点、步骤或优点一律凑成三项，且删掉任一项也不损失信息，就算毛病。

> "Ideas arrive in threes to sound complete, whether the meaning has three parts or not." —— humanizer / §B.6 Pattern 6

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DS-03 · 不拿金句收尾

`copy` · constraint · P2 · `humanizer`

**断言**：段落、卡片或整页的最后一句若只是复述上文、给前文盖章，就算毛病；同样的收尾句在几节后重复出现更明显。

> "The line asks the reader to pause on a claim instead of adding to it." —— humanizer / §A.2 Pattern 2

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DS-07 · 不打不存在的反对者

`copy` · constraint · P2 · `humanizer`

**断言**：文案先自我防御——「需要说明的是」「这并不是说…」「我们并不是要否定…」「有人可能会问」——而那个反方主张在文中从未出现，就算毛病。

> "The text answers an objection or rejects an option that appears nowhere else, usually a leftover from an earlier draft." —— humanizer / §A.5 Pattern 5

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DSY-14 · 要牺牲目的才能合并就别合并

`system` · constraint · P2 · `design-systems`

**断言**：把多个元素合并成一个模式时，如果需要牺牲其中任何一个的目的才能统一结构，这就是「不该合并」的明确判据。

> "if you struggle to unify the structures of multiple elements without compromising their purpose, it’s an indication that they shouldn’t be merged." —— p.198

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ETS-02 · 插入块的垂直空间取整行距

`typography` · constraint · P2 · `the-elements-of-typographic-style`

**断言**：标题、引文、图注这些插入正文的块，占用的垂直空间应当是基本行距的整数倍，否则正文回不到原来的基线节奏。

> "This means that the total amount of vertical space consumed by each departure from the main text should be an even multiple of the basic leading." —— p.38

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ETS-04 · 字号阶梯必须收敛

`typography` · constraint · P2 · `the-elements-of-typographic-style`

**断言**：全站字号应当取自一套少而彼此相关的尺度，不要为每个位置随手取一个中间值。尺度越杂乱，层级差异越无法被稳定感知。

> "Use the old familiar scale, or use new scales of your own devising, but limit yourself, at first, to a modest set of distinct and related intervals." —— p.45

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ETS-09 · 注释字号不得大于正文

`typography` · constraint · P2 · `the-elements-of-typographic-style`

**断言**：注释文字不得大于正文。脚注通常在 8–9pt 量级，尾注 9–10pt 量级；注释是附属信息，字号一大就会与正文争夺注意力。

> "Footnotes rarely need to be larger than 8 or 9 pt. Endnotes are typically set in small text sizes: 9 or 10 pt." —— p.68

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ETS-12 · 行长与版心比例先定

`typography` · constraint · P2 · `the-elements-of-typographic-style`

**断言**：开始排内容之前，先把行宽与版心比例定成明确数值，不要任由容器宽度决定行长。

> "The line length should be optimal and the page impeccably proportioned." —— p.96

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ETS-16 · 两端对齐时字距弹性限五分之一

`typography` · constraint · P2 · `the-elements-of-typographic-style`

**断言**：做两端对齐时，字符间距（含字偶距）的可调幅度应压到词间距弹性的约五分之一以内；不要按同一比例同时拉伸字距与词距。

> "In English, where on average there are five times more letters than spaces on a page, the allowable elasticity in intra- and intercharacter spacing should usually be held to around one fifth of the elasticity permitted in the spaces between words." —— p.192

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
