# 复核批次 09/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## RU-CL-11 · 彩色底上让文字接近底色

`color` · suggestion · `refactoring-ui`

**断言**：在彩色背景上制造层级，靠的是让文字颜色更接近背景色，而不是给它换一个浅灰。

> "Making the text closer to the background color is what actually helps create hierarchy" —— p.43
> "Choose a color with the same hue, and adjust the saturation and lightness until it looks right to you" —— p.44

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-CL-12 · 高保真阶段也先别引入颜色

`color` · suggestion · `refactoring-ui`

**断言**：即使已经准备把想法做成更高保真的稿子，也要克制，先不要引入颜色。

> "Even when you’re ready to refine an idea in higher fidelity, resist the temptation to introduce color right away." —— p.12
> "By designing in grayscale, you’re forced to use spacing, contrast, and size to do all of the heavy lifting." —— p.13

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-CL-13 · 换明暗的另一条路是转色相

`color` · suggestion · `refactoring-ui`

**断言**：改变一个颜色的明暗，除了调亮度，还有另一条路：旋转它的色相。

> "another way you can change the brightness of a color is by rotating its hue" —— p.155

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-DP-01 · 凸起件上边缘提亮、下方压暗

`depth` · suggestion · `refactoring-ui`

**断言**：要让元素看起来从页面上浮起，就按顶光打光：上边缘比正面略亮，元素下方有一小片被自己挡住光的暗影。

> "usually using a top border or an inset box shadow with a slight vertical offset" —— p.176
> "adding a small dark box shadow with a slight vertical offset" —— p.176

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-DP-02 · 凹陷件方向与凸起相反

`depth` · suggestion · `refactoring-ui`

**断言**：要让元素看起来凹进页面，就把光反过来用：下边缘更亮，顶部有一片挡住光的暗影。

> "give that edge a slightly lighter color using a bottom border or inset shadow with a negative vertical offset" —— p.177
> "add a small dark inset box shadow with a slight positive vertical offset" —— p.178

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-DP-03 · 阴影越大 = 抬得越高

`depth` · suggestion · `refactoring-ui`

**断言**：阴影的大小与模糊半径决定元素在 z 轴上离用户多近：小而紧的阴影只是略微抬起，大而散的阴影则显得贴近用户、也更抢注意力。

> "Small shadows with a tight blur radius make an element feel only slightly raised off of the background" —— p.180
> "five options is usually plenty" —— p.182

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-DP-04 · 分隔先用背景色差与阴影，别先用边框

`depth` · suggestion · `refactoring-ui`

**断言**：需要在两个元素之间做分隔时，先别拿边框：轻微的底色差通常就够，要轮廓时 box shadow 也能像边框一样勾出形状，却更不抢眼。

> "This approach works best when the element you are applying the box shadow to is not the same color as the background" —— p.239
> "Giving adjacent elements slightly different background colors is usually all you need to create distinction between them" —— p.240

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-DP-05 · 同色系里浅色显近、深色显远

`depth` · suggestion · `refactoring-ui`

**断言**：同一色系里，更浅的物体显得离我们更近，更深的显得更远。

> "lighter objects feel closer to us and darker objects feel further away" —— p.191

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-LY-01 · 视觉层级是元素之间的重要性排序

`layout` · suggestion · `refactoring-ui`

**断言**：视觉层级指的是界面里的元素彼此之间「显得有多重要」的相对关系。

> "Visual hierarchy refers to how important the elements in an interface appear in relation to one another" —— p.36

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-LY-02 · 突出不了就削弱竞争者

`layout` · suggestion · `refactoring-ui`

**断言**：想要某个元素更被注意到时，可以改为削弱那些与它竞争注意力的元素。

> "figure out how you can de- emphasize the elements that are competing with it" —— p.46
> "it’s often a good approach to “turn down” the less important one, rather than “turn up” the more important" —— p.443

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-LY-03 · 内容需要多宽就只给多宽

`layout` · suggestion · `refactoring-ui`

**断言**：内容只需要 600px 宽，就只用 600px，不必占满可用的画布。

> "If you only need 600px, use 600px." —— p.76

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-LY-04 · 侧栏用固定宽度，主内容吃掉剩余

`layout` · suggestion · `refactoring-ui`

**断言**：在很多情况下，给侧栏一个按内容优化过的固定宽度，比给它一个相对宽度更合理。

> "it makes much more sense to give the sidebar a fixed width that’s optimized for its contents" —— p.86

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-LY-06 · 用 max-width 管上限，别靠栅格列宽

`layout` · suggestion · `refactoring-ui`

**断言**：给元素一个 max-width 让它不要变得太大，只在屏幕小于这个宽度时才让它收缩。

> "give them a max-width so they don’t get too large, and only force them to shrink when the screen gets smaller than that max-width" —— p.89

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-LY-07 · 大元素在小屏要缩得更快

`layout` · suggestion · `refactoring-ui`

**断言**：大屏上比较大的元素，到小屏时要缩得比本来就比较小的元素更快。

> "elements that are large on large screens need to shrink faster than elements that are already fairly small" —— p.94

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-LY-08 · 窄内容失衡就拆栏，别拉宽

`layout` · suggestion · `refactoring-ui`

**断言**：内容在更窄的宽度下表现最好、但在宽界面里显得失衡时，可以把它拆成多栏，而不是单纯把它做宽。

> "see if you can split it into columns instead of just making it wider" —— p.79

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-SP-02 · 留白从「太多」开始往回删

`space` · suggestion · `refactoring-ui`

**断言**：更好的做法是先给明显过多的空间，再往回删到满意为止。

> "A better approach is to start by giving something way too much space, then remove it until it you’re happy with the result" —— p.68

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-SP-05 · 以 16px 为基准长出整条尺度

`space` · suggestion · `refactoring-ui`

**断言**：16px 是个很好的起点，因为它能被整除得很漂亮。

> "16px is a great number to start with because it divides nicely" —— p.72

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-SP-07 · 做密要是个决定，不是默认

`space` · suggestion · `refactoring-ui`

**断言**：把界面做密，应当是一个刻意的决定；「内容多，所以挤」不是理由。

> "The important thing is to make this a deliberate decision instead of just being the default." —— p.69

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-ST-01 · 先做一个功能，不先做外壳

`layout` · suggestion · `refactoring-ui`

**断言**：做新设计时，最容易让自己受挫、卡住的做法，就是一上来试图「设计整个应用」。

> "The easiest way to find yourself frustrated and stuck when working on a new design is to start by trying to “design the app.”" —— p.8

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-ST-02 · 先做低保真，别一开始就抠细节

`layout` · suggestion · `refactoring-ui`

**断言**：设计新功能的最早阶段，不要在字体、阴影、图标这类低层决定上纠缠。

> "it’s important that you don’t get hung up making low-level decisions about things like typefaces, shadows, icons, etc." —— p.12

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-TY-01 · 字号阶梯底部密、顶部疏

`typography` · suggestion · `refactoring-ui`

**断言**：字号阶梯不应等差递增：阶梯底部相邻档的跳差要小，到了顶部则不必为 46px 与 48px 这种一两像素的差别花时间。

> "Smaller jumps between font sizes are useful at the bottom of the scale" —— p.103
> "you don’t want to waste time deciding between 46px and 48px for a large headline" —— p.103

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-TY-04 · 行高与字号成反比

`typography` · suggestion · `refactoring-ui`

**断言**：行高与字号成反比：小字用更高的行高，大字用更矮的行高。

> "Line-height and font size are inversely proportional — use a taller line-height for small text and a shorter line-height for large text." —— p.125
> "you might not need any extra line spacing" —— p.124

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-TY-05 · 混排字号按基线对齐

`typography` · suggestion · `refactoring-ui`

**断言**：在同一行里混用不同字号时，优先按字母基线对齐；字号差距大时，垂直居中未必难看。

> "A better approach is to align mixed font sizes by their baseline" —— p.119
> "often won’t look bad enough to catch your attention" —— p.119

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-TY-06 · 全大写文本要加字距

`typography` · suggestion · `refactoring-ui`

**断言**：全大写文本沿用字体默认字距时更难辨读，通常需要把字距调大。

> "using the default letter-spacing often leads to text that is harder to read" —— p.134
> "As a general rule, you should trust the typeface designer" —— p.132

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RWD-01 · 别把印刷式的控制搬到网页

`layout` · suggestion · `responsive-web-design`

**断言**：不要把印刷式的「完全控制」照搬到网页。设计师在印刷中习惯的那种掌控，很大程度上只是纸张尺寸固定带来的产物；网页没有这个限制，应当为它的伸缩性设计。

> "[t]he control which designers know in the print medium, and often desire in the web medium, is simply a function of the limitation of the printed page. We should embrace the fact that the web doesn’t have the same constraints, and design for this flexibility." —— p.12

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RWD-03 · 相对字号 = 目标 ÷ 上下文

`typography` · suggestion · `responsive-web-design`

**断言**：把设计稿的像素字号改写为相对单位时，要用**目标字号除以所在上下文的字号**，而不是把像素值照抄一个单位后缀。

> "So if we need to express our h1’s target font size (24px) relative to its context (16px), we get: 24 ÷ 16 = 1.5" —— p.27

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RWD-05 · 流式网格里别用固定 px 留白

`layout` · suggestion · `responsive-web-design`

**断言**：在流式（按比例伸缩的）网格里，横向内边距与留白沟槽不要用固定 px；固定值会做出与整体比例系统对不齐的沟槽。

> "But a fixed value for that padding-left would create a gutter that doesn’t line up with the rest of our fluid grid." —— p.41

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RWD-09 · 优先缩放而非裁剪

`layout` · suggestion · `responsive-web-design`

**断言**：处理图片与容器的宽度冲突时，优先用 `max-width` 缩放，而不是用 `overflow` 裁切。

> "In fact, I’ve found that in the overwhelming majority of cases, overflow is generally less useful than scaling the image via max-width." —— p.67

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RWD-13 · 断点按视口宽度，不按设备宽度

`layout` · suggestion · `responsive-web-design`

**断言**：断点要用 `max-width`（视口宽度），不要用 `max-device-width`（设备屏幕宽度）。前者让窄的桌面窗口也命中同一套小屏样式。

> "But since we’re using max-width, not max-device-width, narrower browser windows on your desktop or laptop will apply this “small screen”-friendly range as well." —— p.90

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RWD-14 · 窄断点只补该区间独有问题

`layout` · suggestion · `responsive-web-design`

**断言**：由宽到窄叠加断点时，更窄的那条查询只需要处理「该区间独有」的问题——因为更宽断点的规则在小屏上仍然生效。

> "In other words, rules from both queries are applied at the smallest end of the resolution spectrum. As a result, our second query only needs to concern itself with the design problems unique to viewports no wider than 520px." —— p.102

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
