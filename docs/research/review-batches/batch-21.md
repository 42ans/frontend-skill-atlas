# 复核批次 21/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## GBP-03 · 概数连写不加顿号

`copy` · constraint · P2 · `gb-t-15834-2011`

**断言**：两个相邻数字连用表示概数时，中间不加顿号：「两三个工作日」「三五年经验」「七八成把握」。只有数字连用是缩略形式（「一、二、三产业」「三、四号楼」）时，才用顿号。

> "相邻或相近两数字连用表示概数通常不用顿号。若相邻两数字连用为缩略形式，宜用顿号。" —— p.8

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GBP-04 · 并列的引号书名号之间不加顿号

`copy` · constraint · P2 · `gb-t-15834-2011`

**断言**：并列的各项各自带了引号或书名号时，之间不用顿号：「保存」「取消」「确定」；《办法》《规定》《细则》。只有在引号或书名号之后还插了括注等其他成分时，才宜补顿号。

> "标有引号的并列成分之间、标有书名号的并列成分之间通常不用顿号。若有其他成分插在并列的引号之间或并列的书名号之间（如引语或书名号之后还有括注），宜用顿号。" —— p.8

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GBP-05 · 冒号引出的范围要收到句号

`copy` · constraint · P2 · `gb-t-15834-2011`

**断言**：冒号引出的内容要与提示语的范围一致：冒号提示到哪，句号就在哪收住。一句话、几句话、几段话都可以，但范围的边界必须清楚——不能只引出一个词就收，也不能把下一件事一起括进来。

> "冒号提示范围无论大小（一句话、几句话甚至几段话），都应与提示性话语保持一致（即在该范围的末尾要用句号点断）。应避免冒号涵盖范围过窄或过宽。" —— p.19

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GBP-06 · 引号套引号外双内单

`copy` · constraint · P2 · `gb-t-15834-2011`

**断言**：提示语里要引用本身已经带引号的内容（用户输入、文件名、报错原文）时，外层用双引号，里层换单引号。中文界面不用英文直引号 `"`，也不要把前引号与后引号配成同一个形状。

> "当引号中还需要使用引号时，外面一层用双引号，里面一层用单引号。" —— p.10

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GBP-07 · 作品名套嵌用单书名号

`copy` · constraint · P2 · `gb-t-15834-2011`

**断言**：提到书名、篇名、刊物名、文件名这类作品名时用双书名号《…》；里面还要再嵌一层书名号时，内层换单书名号〈…〉，外层仍是《…》。两层都用《》会让读者找不到闭合。

> "标示书名、卷名、篇名、刊物名、报纸名、文件名等。" —— p.15
> "当书名号中还需要书名号时，里面一层用单书名号，外面一层用双书名号。" —— p.15

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GBP-08 · 图表说明末尾不加句号

`copy` · constraint · P2 · `gb-t-15834-2011`

**断言**：图或表的短语式说明文字（题注、卡片配图说明、缩略图下的标注）中间可以用逗号，末尾不加句号；即使说明文字较长、前面的语段已经出现过句号，结尾处仍然不加。

> "图或表的短语式说明文字，中间可用逗号，但末尾不用句号。即使有时说明文字较长，前面的语段已出现句号，最后结尾处仍不用句号。" —— p.18

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GBP-09 · 分项带句号就收掉分号

`copy` · constraint · P2 · `gb-t-15834-2011`

**断言**：分项列举时，只要有一项或多项已经是带句号的完整句，各项末尾就不能再补分号。要么各项都是短句、末尾不点句号；要么各项都是完整句、各自带句号收尾；不要出现「完整句＋分号」这种半截写法。

> "分项列举的各项有一项或多项已包含句号时，各项的末尾不能再用分号。" —— p.18

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GBP-10 · 日期用短横线连接

`copy` · constraint · P2 · `gb-t-15834-2011`

**断言**：用阿拉伯数字写年月日的简写形式时，各段之间用短横线连接号：2026-11-27。不用顿号，也不用斜线、点号把年、月、日隔开。

> "用阿拉伯数字表示年月日的简写形式时，用短横线连接号，不用顿号。" —— p.18

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GBP-12 · 括注按所注范围落位

`copy` · constraint · P2 · `gb-t-15834-2011`

**断言**：括号注释谁，就放在谁后面：注释句中某个词的括号紧贴该词（「保存（Ctrl+S）」）；注释整句的括号放在全句句末点号之后（「导入仅支持 CSV。（格式见帮助页。）」）。

> "句内括号用于注释句子里的某些词语，即本身就是句子的一部分，应紧跟在被注释的词语之后。句外括号则用于注释句子、句群或段落，即本身结构独立，不属于前面的句子、句群或段落，应位于所注释语段的句末点号之后。" —— p.19

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GBP-13 · 引用原话时句末点号归位

`copy` · constraint · P2 · `gb-t-15834-2011`

**断言**：引用用户原话、公告原文时：引文完整且独立使用，或虽然只是嵌入但自带问号、叹号，句末点号留在引号内；其余情况（引文只是句中一个片段），句末点号写在引号外。

> "当引文完整且独立使用，或虽不独立使用但带有问号或叹号时，引号内句末点号应保留。除此之外，引号内不用句末点号。" —— p.23

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GBP-14 · 问号叹号叠用最多三个

`copy` · constraint · P2 · `gb-t-15834-2011`

**断言**：中文文案里问号、叹号可以叠用，但最多三个；没有异常强烈的情感表达需要时不应叠用。同一句既要表示疑问又要表示感叹时，问号、叹号各用一个并排写在句末。

> "在多个问句连用或表达疑问语气加重时，可叠用问号。通常应先单用，再叠用，最多叠用三个问号。在没有异常强烈的情感表达需要时不宜叠用问号。" —— p.6
> "当句子包含疑问、感叹两种语气且都比较强烈时（如带有强烈感情的反问句和带有惊愕语气的疑问句），可在问号后再加叹号（问号、叹号各一）。" —— p.6

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GDS-07 · 别用 FAQ 兜结构

`copy` · constraint · P2 · `gds-style-guide`

**断言**：不另设 FAQ 区块：内容按用户需求组织，问题自然落在该在的位置，不需要一份按问题堆起来的清单。

> "Do not use FAQs on GOV.UK. If you write content by starting with user needs, you will not need to use FAQs." —— A–Z 词条：FAQs / p.4

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GOVUK-08 · 故障页不用术语与幽默

`copy` · constraint · P2 · `govuk-design-system`

**断言**：页面不存在或服务故障时，不要写「404」「bad request」「500」这类技术术语，也不要写玩笑话。

> "technical jargon like 404 or bad request" —— GOV.UK / Page not found pages
> "informal or humorous words like oops" —— GOV.UK / Page not found pages

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GRAM-02 · 「因为…因此」不配对

`copy` · constraint · P2 · `tushu-bianji-jiaodui-shouce`

**断言**：一句话里「因为」和「因此」同时出现，就是错的。中文的因果关联词成对使用，配错对等于两个词抢同一个位置。

> "关联词“因为”与“因此”不能搭配。" —— p.73

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GRAM-03 · 「由于…所以」不配对

`copy` · constraint · P2 · `tushu-bianji-jiaodui-shouce`

**断言**：「由于」和「所以」不能配对。规范把两对写死了：「由于」与「因而」或「因此」成对，「所以」与「因为」成对。跨对搭配就是病句。

> "“由于”与“因而”或“因此”成对出现，“所以”与“因为”成对出现。" —— p.76

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GRAM-04 · 约数别叠着用

`copy` · constraint · P2 · `tushu-bianji-jiaodui-shouce`

**断言**：一个数字只能被一个约数标记修饰。「约」「大约」「近」「左右」「上下」「余」「多」「许」这些词，一句话里的同一个数量最多留一个。

> "口语和书面语里都经常会出现表意重复的冗余成分，造成叠床架屋。" —— p.77

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GRAM-05 · 有数量词就不再加「们」

`copy` · constraint · P2 · `tushu-bianji-jiaodui-shouce`

**断言**：前面已经有表示数量的词（三个、多名、数十位），后面的名词就不加「们」。「们」只跟不带数量的指人名词。

> "一群孩子们有说有笑地走出了校园。" —— p.78

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GRAM-07 · 「二次」该写「两次」

`copy` · constraint · P2 · `tushu-bianji-jiaodui-shouce`

**断言**：「二次」在表示**次数**时是错的，要写「两次」；表示**序数**时写「第二次」。数字「二」只跟传统度量衡（二斤、二尺）和固定词（二者、二维码）走。

> "其他情况下，一般用“两”。这里的“二次”应改为“两次”。" —— p.80

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ICON-04 · 斜线要比横竖线短

`icon` · constraint · P2 · `the-icon-handbook`

**断言**：同一图标里，斜向笔画要比横竖笔画短，例如加号里的斜杠；等长会让斜线看起来更长更重。

> "the diagonal bar needs to be shorter than a vertical or horizontal one, such as those in the plus sign" —— p.72

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-09 · 追加内容后焦点跟过去

`a11y` · constraint · P2 · `inclusive-design-patterns`

**断言**：用「加载更多」追加内容后，可以把焦点移到第一条新内容的标题上——这是原书给的一种有效做法，而不是只从按钮上移除焦点。

> "An effective course here is to switch focus to the title (<h3>) of the first newly returned product." —— p.243
> "The outcome is that keyboard (including screen reader) users are sent right to the start of the page content." —— p.243

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-13 · 导航地标里放链接列表

`a11y` · constraint · P2 · `inclusive-design-patterns`

**断言**：导航地标区域应当包含一个无序链接列表。

> "landmark regions should contain an unordered list of links." —— p.128

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-19 · fieldset 没有 legend 就没意义

`a11y` · constraint · P2 · `inclusive-design-patterns`

**断言**：fieldset 通常只在表单里确实存在多组字段、且能给出有意义的 legend 时才用；没有 legend 的 fieldset 没有意义。按经验，组内只有一个字段时通常不必加 fieldset。

> "Bearing in mind that <fieldset>s are pointless without <legend>s" —— p.274
> "the <fieldset> and <legend> create too much verbosity for little to no gain, so probably shouldn’t be there." —— p.274

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-25 · 文章以标题开头，不以日期开头

`a11y` · constraint · P2 · `inclusive-design-patterns`

**断言**：文章不应以发布日期开头，而应以标题开头。

> "it is therefore important not to open an article with its publish date, but with its heading" —— p.77

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IMO-05 · 按渲染尺寸出图

`perf` · constraint · P2 · `image-optimization`

**断言**：交付的图片要按实际渲染尺寸（把设备像素比算进去）裁切与压缩。渲染尺寸比实际图片小到 25KB 以上，就判为尺寸不合规。

> "If the rendered size is at least 25 kb smaller than the actual size, the image fails the audit." —— p.105

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IMO-07 · 不向用户发送超尺寸图片

`perf` · constraint · P2 · `image-optimization`

**断言**：不要向用户发送比其屏幕上实际渲染版本更大的图片。多出来的像素不会让画面更清晰，只是多下载、多解码、多占内存。

> "Aim to avoid serving images larger than the version rendered on the user’s screen. Anything larger can result in wasted bytes that increase page load time." —— p.237

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IMO-11 · 别用时间戳破缓存

`perf` · constraint · P2 · `image-optimization`

**断言**：不要在图片 URL 上追加时间戳来强制更新。那样改的是缓存键：用户拿到了新版本，却从此命中不了缓存。

> "This changes the url being cached and can mean that while users will get the latest version, they may never benefit from caching as the url being requested is always considered different." —— p.268

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IMO-15 · 背景图没有原生懒加载

`component` · constraint · P2 · `image-optimization`

**断言**：用 CSS 背景图承载**内容图片**时，不能指望 `loading` 属性延后加载；要么另做方案（如 Intersection Observer），要么改成真正的 `<img>` 以获得原生懒加载。

> "Background images in css cannot take advantage of the loading attribute." —— p.303

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## M3-04 · chip 必须成组出现

`component` · constraint · P2 · `material3`

**断言**：chip 应始终作为一组出现；承载它们的 chip set 被当作 toolbar，可以放各类 chip，也可以放其它工具栏项。

> "Chips should always appear in a set." —— Chips / Usage > Chip sets

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## M3-13 · 一条 tab 条只用一种 tab

`component` · constraint · P2 · `material3`

**断言**：一个 tab 条里只用同一种 tab；primary tab 表示主要的内容目的地，secondary tab 用在内容区内部，进一步分开相关内容、建立次一级层级。

> "Use the same type of tab in a tab bar." —— Tabs / Usage

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MIM-01 · 同功能控件要放在同一位置

`layout` · constraint · P2 · `designing-with-the-mind-in-mind`

**断言**：同一功能的信息与控件，在它出现的每一页都要放在**同一个位置**，并保持一致的视觉形态。

> "Place information and controls in consistent locations. Controls and data displays that serve the same function on different pages should be placed in the same position on each page on which they appear." —— Ch.6 / Our Perception is Biased

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
