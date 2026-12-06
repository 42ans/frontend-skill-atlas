# 复核批次 04/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## CN-19 · 短不是目的，说清才是

`copy` · suggestion · `yufa-xiuci-jianghua`

**断言**：省略要有底线：话说得不周全、意思没能完全表达出来，那也是不对的。删字的合格线是「意思没少」，不是「字更少」。

> "不把话说周全，使意思不能完全表达出来，那也是不对的。" —— p.271

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-05 · 灰底加一个强调色

`dataviz` · suggestion · `storytelling-with-data`

**断言**：视觉整体用灰阶做底，只挑一个醒目的颜色，把注意力引到想让受众看的地方。

> "I typically design my visuals in shades of grey and pick a single bold color to draw attention where I want it." —— p.133

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-07 · 网格线能去就去

`dataviz` · suggestion · `storytelling-with-data`

**断言**：网格线能去掉就去掉，去掉后数据对比更强、更突出；真要留下，也只做成细线浅灰，不跟数据抢注意力。

> "When you can, get rid of them altogether: this allows for greater contrast, and your data will stand out more." —— p.109

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-09 · 直接标注替代图例

`dataviz` · suggestion · `storytelling-with-data`

**断言**：多系列折线把系列名直接标在线端，省掉图例与数据之间来回查对的功夫。

> "The various lines in the graph are labeled directly, so there’s no work going back and forth between a legend" —— p.169

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-10 · 标题位写结论

`dataviz` · suggestion · `storytelling-with-data`

**断言**：图表和页面顶部的标题位，要写结论或希望受众采取的行动，而不是「2015 预算」这类描述性标题。

> "Instead use this space for an action title." —— p.157

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-12 · 多量纲用表格

`dataviz` · suggestion · `storytelling-with-data`

**断言**：要比较多个不同度量单位、或让混合受众各自找自己那一行时，用表格；表格走语言通道，是被逐行逐列读的。

> "Tables interact with our verbal system, which means that we read them." —— p.56

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-15 · 一次只强调一条线

`dataviz` · suggestion · `storytelling-with-data`

**断言**：线太多时，用前注意属性一次只强调一条线：给它上色、加粗，并在端点加标记和数值。

> "use preattentive attributes to draw attention to a single line at a time" —— p.245
> "As the mouse rolls over an area of interest on the graphic, highlight that slice of data and dim the rest." —— p.331

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-16 · 去掉图表边框与底纹

`dataviz` · suggestion · `storytelling-with-data`

**断言**：除数据本身之外，图表的边框和背景底纹是绘图工具的默认值，可以整个删掉；删掉后读者仍会把图读成一个整体。

> "we can remove them and our graph still appears as a cohesive entity" —— p.94

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-17 · 颜色少用才有效

`color` · suggestion · `storytelling-with-data`

**断言**：颜色要起作用，就得少用：一屏里被上色的元素越多，越没有东西能跳出来。

> "For color to be effective, it must be used sparingly." —— p.134
> "Everything was different, which meant that nothing stood out." —— p.134
> "we should think about what we want to highlight to our audience and only use color there" —— p.163

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-18 · 页边距不塞内容，也别拉满

`space` · suggestion · `storytelling-with-data`

**断言**：页边距保持无文字、无图形；内容按自身需要的尺寸定宽，不要为了让页面「满」而拉伸。

> "Margins should remain free of text and visuals." —— p.102

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-20 · 正负用蓝与橙

`dataviz` · suggestion · `storytelling-with-data`

**断言**：同时表达正负值时，正向用蓝、负向用橙，不用红绿这一对。

> "I frequently use blue to signal positive and orange for negative" —— p.137

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-21 · 品牌色只留一两个当线索

`dataviz` · suggestion · `storytelling-with-data`

**断言**：必须用品牌色时，只挑一两个当「看这里」的线索，其余压成灰或黑。

> "keep the rest of your color palette relatively muted with shades of grey or black" —— p.140

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-22 · 高亮别超过一成

`dataviz` · suggestion · `storytelling-with-data`

**断言**：一幅视觉里被高亮的内容，面积不超过整幅的约 10%。

> "at most 10% of the visual design be highlighted" —— p.145

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-23 · 换暗底要重算强调色

`dataviz` · suggestion · `storytelling-with-data`

**断言**：换底色要重算强调色：白底上离白越远越突出；黑底上原本在白底里刺眼的颜色反而抢眼。

> "With a white background, the further a color is from white, the more it will stand out" —— p.225
> "some colors that are typically verboten with a white background (for example, yellow) are incredibly attention grabbing against black" —— p.225

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-24 · 标签用它所描述数据的颜色

`dataviz` · suggestion · `storytelling-with-data`

**断言**：让标签与它描述的数据同色，读者就能看出这两者相关。

> "make the data labels the same color as the data they describe" —— p.113

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-25 · 图标题用深灰，纯黑留给强调

`dataviz` · suggestion · `storytelling-with-data`

**断言**：图标题通常用深灰，而不是纯黑；纯黑留给没有其他颜色可用时、真正需要强调的那一处。

> "I almost always use dark grey for the graph title." —— p.169
> "This ensures that it stands out, but without the sharp contrast you get from pure black on white (rather, I preserve the use of black for a standout color when I’m not using any other colors)." —— p.169

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-27 · 缺口用空心描边块

`dataviz` · suggestion · `storytelling-with-data`

**断言**：表达「缺口」时，用只有描边、内部留空的块来画；空出来的视觉本身就在说明缺了多少。

> "The unmet need is depicted by an outline only, to visually show empty space, reinforcing that this represents a gap." —— p.175

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-28 · 表格用单色饱和度编码大小

`dataviz` · suggestion · `storytelling-with-data`

**断言**：在表格里可以用单一颜色的饱和度深浅来编码数值大小，读者不必逐行心算排序，极端值会先被看到。

> "we can use color saturation to provide visual cues" —— p.58
> "To reduce this mental processing, we can use color saturation to provide visual cues, helping our eyes and brains more quickly target the potential points of interest." —— p.58

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-29 · 强调一个点会压掉其他点

`dataviz` · suggestion · `storytelling-with-data`

**断言**：高亮一个点会让其他点更难被看到；所以强调要留给解释阶段，探索阶段尽量不强调。

> "when you highlight one point in your story, it can actually make other points harder to see" —— p.128
> "When you’re doing exploratory analysis, you should mostly avoid the use of preattentive attributes for this reason. When it comes to explanatory analysis, however, you should have a specific story you are communicating to your audience." —— p.128

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-30 · 底色用灰，黑留给最该跳出的

`dataviz` · suggestion · `storytelling-with-data`

**断言**：底色通常用灰而不是黑：强调色在灰底上的对比更强，黑色要留给真正需要跳出来的时刻。

> "My base color is grey, not black, to allow for greater contrast since color stands out more against grey than black." —— p.133

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-31 · 留白把注意力推到有内容处

`space` · suggestion · `storytelling-with-data`

**断言**：留白可以被有意识地用来把注意力引向页面上非空白的部分；当只有一件最重要的事时，可以让它成为页面上唯一的内容。

> "space can be used strategically to draw attention to the parts of the page that are not white space" —— p.102
> "If there is one thing that is really important, think about making that the only thing on the page." —— p.102

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DI-01 · 颜色先于阅读到达

`color` · suggestion · `designing-interfaces`

**断言**：数据全用同一种颜色的文字呈现时，读者被迫逐个读值再思考；颜色在意识之前就已把信息传达出去。

> "visually monotonous text forces you to read the values and think about them" —— p.312
> "Certain visual features operate preattentively: they convey information before the viewer pays conscious attention." —— p.312

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DI-02 · 强对比给张力，弱对比给舒缓

`color` · suggestion · `designing-interfaces`

**断言**：强对比引发张力、力量与大胆感；弱对比更舒缓、更放松。

> "Strong contrast evokes tension, strength, and boldness; low contrast is more soothing and relaxing." —— p.517

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DI-03 · 全屏长时应用要降视觉强度

`color` · suggestion · `designing-interfaces`

**断言**：全屏或长时间使用的应用，应压低饱和色、超大字号、强对比和抢眼纹理。

> "tone down the saturated colors, huge text, high contrast, and eye-catching textures" —— p.526
> "If you design an application meant to be used at full size or for a long time, tone down the saturated colors, huge text, high contrast, and eye-catching textures—make the design quiet, not loud." —— p.526

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DI-04 · 视口框不必红，只需一眼可见

`dataviz` · suggestion · `designing-interfaces`

**断言**：总览视图里的视口框不必按惯例画成红框；它只要与底图有足够的对比、一眼就能看见。

> "They’re usually red boxes by convention, but they don’t have to be—they just need to be visible at a glance" —— p.325

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DI-05 · 刷选的点在各视图里长得一样

`dataviz` · suggestion · `designing-interfaces`

**断言**：一组联动视图里，同一批被刷选中的数据点在每个视图中都要用相同的视觉特征呈现。

> "If the brushed data points appear with the same visual characteristics in all the data views" —— p.341
> "the user can more easily find them and recognize them as being brushed. They also form a single perceptual layer" —— p.341

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DI-06 · 有序数值用两端点色过渡

`dataviz` · suggestion · `designing-interfaces`

**断言**：用颜色表示有序数值时，选两个端点色，中间的数值由两端之间的色阶连续表示。

> "shades of color between those endpoints represent values in between" —— p.366
> "For a numeric value, choose two colors for the “endpoints” of the range of possible values, such as red and green, white and blue, yellow and red, and so on;" —— p.366

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DI-07 · 目标周围那圈空白也可以点

`space` · suggestion · `designing-interfaces`

**断言**：可以把紧挨目标的一圈空白也做成可点击的命中区；控件看起来没变大，却多出几像素的容错。

> "make the whitespace immediately surrounding a target tappable" —— p.493

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DSY-01 · 功能模式与审美模式分开判

`system` · suggestion · `design-systems`

**断言**：系统里的条目分两类，判据不同：功能模式回应用户「要什么、需要什么」；审美模式管用户「凭直觉感到什么、怎么做」。两者不能互相代偿。

> "If functional modules reflect what users want and need, then perceptual patterns focus on what they feel or do intuitively." —— p.90

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DSY-02 · 用动词定义模式

`system` · suggestion · `design-systems`

**断言**：定义模式时描述它「做什么」——用动词短语，而不是「它是什么」——名词。动词写法能拓宽潜在用例，也能把目的定得更准。

> "Describing a pattern with a verb rather than a noun can help you to broaden potential use cases for a pattern and define its purpose more accurately." —— p.74

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
