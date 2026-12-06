# 复核批次 07/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## IA4-15 · 导航页别进检索索引

`component` · suggestion · `information-architecture`

**断言**：检索范围要排除纯导航页（分类页、目录页、索引页）；否则它们只会挤占真正的目标页、把结果弄乱。

> "If navigation pages are included in the retrieval process, they will just clutter up the retrieval results." —— p.243

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-16 · 结果信息量随确定度调

`layout` · suggestion · `information-architecture`

**断言**：每条结果显示多少信息，应随用户对目标的确定程度调整：确定时少给字段、直接命中；不确定时多给描述与差异，帮用户比较。

> "Display less information to users who know what they’re looking for, and more information to users who aren’t sure what they want." —— p.256

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-17 · 异质文档慎用相关性排名

`layout` · suggestion · `information-architecture`

**断言**：被检索的文档类型越异质，按相关性排出来的顺序越不可靠，越需要额外的人工设计来校准。

> "The more heterogeneous your documents are, the more careful you’ll need to be with relevance ranking." —— p.266

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-19 · 高级检索留给少数人

`component` · suggestion · `information-architecture`

**断言**：把检索的重型功能（布尔式、字段限定、范围构造）放在「高级检索」页，留给少数愿意用的人；同时把主检索设计到**大多数人永远不需要打开它**。

> "a good rule of thumb is to expose your search engine’s various heavy-duty search functions on the advanced page for those few users who want to have a go at them" —— p.281

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-20 · 同义词环可默认生效，精确优先

`copy` · suggestion · `information-architecture`

**断言**：同义词环可以默认生效以提升召回，但必须把命中原词的结果排在由同义词扩展出来的结果之前。

> "you might use synonym rings by default but order the exact keyword matches at the top of the search results list." —— p.297

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-21 · 词表的核心是同义词管理

`copy` · suggestion · `information-architecture`

**断言**：站点词表（controlled vocabulary）的首要职能是**同义词管理**：把多种说法与变体映射到一个首选词，这样语言的歧义才不会挡住查找。

> "Its most important goal is synonym management—the mapping of many synonyms or word variants onto one preferred term or concept—so the ambiguities of language don’t prevent people from finding what they need." —— p.304

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-22 · 分面问的是怎么描述

`layout` · suggestion · `information-architecture`

**断言**：分面分类把设计问题从「这条内容该放在哪」换成「这条内容该怎么描述」。这一换，才允许一条内容同时落在多个正交维度上。

> "In contrast, the faceted approach asks the question, “How can I describe this?”" —— p.325

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-03 · 不规则形可以占满整格

`icon` · suggestion · `the-icon-handbook`

**断言**：轮廓不规则的图标（星形、心形这类）可以占满整格，圆形可以越出方形参考框，十字介于两者之间。

> "irregular shapes like the star and heart are allowed to take the entire space" —— p.72
> "The circle then overlaps this guide" —— p.72

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-05 · 尖角走奇数网格

`icon` · suggestion · `the-icon-handbook`

**断言**：尖角图标压在偶数网格线上时，抗锯齿会把它渲染成两个像素而发钝；换成奇数网格，尖端落在像素中心，只占一个像素。

> "the point falls in the centre of a pixel, so it only uses one pixel and the point no longer looks blunt" —— p.71
> "Compare it with the same arrow on an odd-numbered grid at 15&times;15px." —— p.71

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-06 · 描边偏重就收到 0.9px

`icon` · suggestion · `the-icon-handbook`

**断言**：描边看起来偏重时，把 1px 减到 0.9px 往往刚好削掉多余的亚像素；数值一致不等于视觉一致，剩下的要按眼睛逐处修。

> "If your 1px stroke looks too heavy, try reducing it to 0.9px." —— p.73
> "you need to tweak them by eye" —— p.73

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-09 · 一套图标只用一种线宽

`icon` · suggestion · `the-icon-handbook`

**断言**：同一套图标里尽可能保持描边宽度一致，避免混用互相打架的笔触风格。

> "Where possible, keep stroke widths consistent and avoid clashing styles" —— p.72

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-10 · 图标可以比文字大几像素

`icon` · suggestion · `the-icon-handbook`

**断言**：图标与文字并排时，两者的尺寸要一起定：图标不必与字号等大，等大往往让它偏小，可以比文字大几像素。

> "you may want to specify a size that works for both" —— p.71
> "it may make the icon too small" —— p.71

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-11 · 校验图标与字段同行

`icon` · suggestion · `the-icon-handbook`

**断言**：表单的校验图标要排在与对应字段同一行，否则用户分不清它属于哪个字段。

> "position them on the same line as the relevant field to avoid ambiguity" —— p.26

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-13 · 导航只给关键项配图标

`icon` · suggestion · `the-icon-handbook`

**断言**：导航要加图标时，先只给最重要的那一项配（如购物车或搜索），而不是每项都配；条款、法律文档这类项通常不值得单独画图标。

> "try it with just the most important one, such as the shop or shopping basket" —— p.35
> "It may not be worthwhile creating an icon for every navigation item" —— p.54

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-14 · 需要文字才懂的图标别硬用

`icon` · suggestion · `the-icon-handbook`

**断言**：如果一个图标要靠文字才看得懂，先怀疑它承担的概念太抽象或太陌生，而不是继续加工图形。

> "Does the icon need supporting text to make it understandable?" —— p.35

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-15 · 图标边框用 20% 黑，不用浅灰

`color` · suggestion · `the-icon-handbook`

**断言**：图标需要边框时，用 20% 的黑而不是固定的浅灰：浅灰描边只在白底上成立，换到别的底色上就显得突兀；半透明的黑会随底色透出来。

> "using a black at 20% opacity would allow the border to blend in with the background and sit more comfortably" —— p.45
> "However, we will not always view this on a white background, and when viewed on other backgrounds, the border jars badly:" —— p.45

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-16 · 渐变只到几乎看不出

`color` · suggestion · `the-icon-handbook`

**断言**：渐变只该做到「几乎注意不到」的程度：一眼就能看出有渐变，说明它太陡了。

> "We can also use subtle gradients on the borders too, which almost unnoticeably adds to the overall effect." —— p.88
> "It’s a good rule of thumb that if you are aware of the gradient, it’s probably too steep." —— p.88

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-17 · 内侧加一道很淡的白描边

`icon` · suggestion · `the-icon-handbook`

**断言**：在图标内侧加一道很淡的透明白描边，能让它的边缘看起来更清晰。

> "these icons have a delicate transparent white inner border" —— p.87
> "This has the effect of making the borders appear crisper:" —— p.87

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-18 · 页面像圣诞树就先改单色

`icon` · suggestion · `the-icon-handbook`

**断言**：如果整个页面或界面给人的感觉像一棵挂满装饰的圣诞树，就先试单色图标。

> "Is the overwhelming feeling of the page or interface like a Christmas tree? If so, try monochrome icons." —— p.35

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-26 · 垂直间距以正文行高为基数

`space` · suggestion · `inclusive-design-patterns`

**断言**：垂直方向的间距以正文行高为基数来取（1×、1.5×、2× 这样），不要写一个与行高无关的像素值。

> "it’s good practice to at least use your paragraph line height as a basis for vertical spacing" —— p.103

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-27 · 链接与按钮共用一种可点色

`color` · suggestion · `inclusive-design-patterns`

**断言**：链接与按钮样式可以不同，但宜共用一种颜色，让这个颜色本身就表示「可点」。

> "if links should be blue, so should buttons: blue comes to mean clickable" —— p.210

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-28 · 移动视口导航排成单列

`layout` · suggestion · `inclusive-design-patterns`

**断言**：移动视口下，导航项宜排成一列，一行一个链接。

> "I would recommend mobile viewports display navigation items in a single vertical column" —— p.179

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IMO-03 · 先用占位图给出预览

`perf` · suggestion · `image-optimization`

**断言**：慢网络下可以用内联 SVG 或低质量占位图先给出近似预览，等完整图片就绪再替换。用户感知的首屏速度会明显好转。

> "This allows users to get a very quick preview of the image, even on slow network connections, before the sharper final image loads in to replace it." —— p.35

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IMO-06 · 首屏之外才懒加载

`perf` · suggestion · `image-optimization`

**断言**：首屏之外的图片，用户当下看不到，不该进入首次加载；改成懒加载可以加快页面加载并缩短可交互时间。

> "Lazy-loading offscreen images can speed up page load time and reduce time-to-interactive." —— p.106

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IMO-08 · 按像素密度供图

`perf` · suggestion · `image-optimization`

**断言**：用 `srcset` 按设备像素比提供多份图源：支持高分屏的设备拿到完整分辨率，不会因此变清晰的设备则不多传字节。

> "This gives you full resolution for devices that support it, without delivering larger file sizes than necessary to devices where it won’t improve the user experience." —— p.228

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IMO-09 · 用 w 描述符标出候选图宽度

`component` · suggestion · `image-optimization`

**断言**：在 `srcset` 中用 `w` 描述符标注每张候选图的像素宽度，浏览器才能结合像素密度与视口大小挑出最合适的一张。

> "The w descriptor tells the browser the width of each image in pixels. This allows the browser to select the right image for retrieval, based on characteristics like the screen’s pixel density and viewport size." —— p.230

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IMO-10 · 版本化的资源才能长缓存

`perf` · suggestion · `image-optimization`

**断言**：带版本号（文件名含 hash）的图片可以设置长 `max-age`（如一年）；未被版本化的资源必须给较短的缓存时长。两者不能同时省略。

> "Versioned images or JavaScript can be cached for a long period of time, while resources that are not versioned likely need a shorter cache time so that users are guaranteed to get a fresh version." —— p.261

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IMO-12 · 静态图可以离线缓存

`perf` · suggestion · `image-optimization`

**断言**：用 Service Worker 在安装阶段把 logo、插图、首屏主图这类静态图缓存到本地；后续访问直接从本地取，不必回源。

> "Service workers are able to cache files locally in the browser and retrieve them without needing to go back to the network." —— p.272

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IMO-17 · 首屏大图按 LCP 元素对待

`perf` · suggestion · `image-optimization`

**断言**：首屏头图、商品主图这类「用户立刻看到的最大元素」通常就是 LCP 元素，不要把它当普通图片随意放大图：优先压缩、提供现代格式与响应式版本；若它对内容没有价值，直接删掉。

> "Images can certainly have slow loading times. They’re frequently the largest contentful element immediately visible to users on many websites." —— p.469

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## M3-01 · 填充按钮只给结束流程的那一个动作

`component` · suggestion · `material3`

**断言**：常用按钮按强调度分成五档（elevated、filled、filled tonal、outlined、text）；填充按钮的视觉冲击力仅次于 FAB，用在重要、并且能结束一段流程的动作上。

> "have the most visual impact after the FAB, and should be used for important, final actions that complete a flow" —— Buttons / Filled button

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
