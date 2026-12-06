# 复核批次 03/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## BDV-08 · 类别多用点图省墨

`dataviz` · suggestion · `better-data-visualizations`

**断言**：类别很多、条形图会显得墨重杂乱时，改用点图（点加连线）——比较更轻，留白更多。

> "The dot plot is an easy way to compare categories—especially many categories—when bars might add too much ink and clutter to the page." —— p.112

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-10 · 热图色阶按比较目的选

`dataviz` · suggestion · `better-data-visualizations`

**断言**：热图用一条统一色阶还是每列各自色阶，取决于读者要做什么比较：跨全部数值比，用统一色阶；在类目内部比，用每列色阶。

> "Which one is better depends on your goals. Do you want your reader to compare across all of the values or within each category?" —— p.128

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-12 · 差距是重点就画差值线

`dataviz` · suggestion · `better-data-visualizations`

**断言**：两条线的差距不要靠读者目测。差距本身是要讲的度量时，直接画差值线（或差值柱）。

> "This is the line-width illusion at work: we tend to assess the distance between curves at the closest point rather than the vertical distance." —— p.155

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-22 · 切片凑成四分之一才用饼图

`dataviz` · suggestion · `better-data-visualizations`

**断言**：饼图只在「要强调的那一片（或几片）合计落在 25%、50%、75% 这类熟悉角度」时才值得用；否则读者估不准面积与角度。

> "A pie chart is therefore perhaps best used when the value(s) of the slice or slices sums to one of these round numbers (25 percent, 50 percent, and 75 percent), for which the angle is familiar." —— p.309

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLR-01 · 隔行底色要低饱和、明度接近

`color` · suggestion · `designing-interfaces`

**断言**：隔行底色要选一对低饱和、明度相近而不相同的色，其中一种用页面底色。

> "Pick a pair of quiet, low-saturation colors that are similar in value but not identical." —— p.249
> "Use two similar shades to alternately color the backgrounds of the table rows." —— p.248

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLR-02 · 小屏更扛得住艳色

`color` · suggestion · `designing-interfaces`

**断言**：同样的强色，小屏扛得住，铺满大屏就会变成压迫。

> "small screens can handle strong colors better than large screens can" —— p.488

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLR-04 · 极高对比也会伤可读性

`color` · suggestion · `inclusive-design-patterns`

**断言**：极高对比（例如纯黑配纯白），对一部分读者反而更难读。

> "very high contrast can actually diminish readability for some users" —— p.58

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLR-05 · 颜色含义随文化变

`color` · suggestion · `the-icon-handbook`

**断言**：同一颜色在不同文化里含义不同，用颜色编码状态前要按目标用户核对。

> "Different cultures attribute different meanings to colours." —— p.25

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLR-06 · 段落内链接靠与正文的对比被认出

`color` · suggestion · `accessibility-for-everyone`

**断言**：正文里的链接要能被认出，靠的是链接文字与正文文字的对比。

> "The contrast between link text and regular text is the key consideration." —— p.57

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-07 · 中文正文不做行尾悬挂

`typography` · suggestion · `clreq`

**断言**：绝大多数中文出版物不在行尾悬挂点号；悬挂是日文做法的延伸，不是中文默认。

> "Most Chinese publications do not use hanging punctuation at line end." —— 6.1.3 Hanging punctuation at line end（p.77）

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-14 · 中文正文混排仍用中文标点

`typography` · suggestion · `clreq`

**断言**：正文以中文为主时，中西混排原则上仍用中文标点、遵守中文用法；只有公式密集的科技书才可统一改用西文句号与省略号。

> "When Western texts are mixed with Han characters, Chinese style punctuation and its common usage should be used in principle" —— 4.1 Characters & encoding（p.23）

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-20 · 疏排用于标题图说与儿童读物

`typography` · suggestion · `clreq`

**断言**：在每个字之间加入固定量的空白叫疏排，常用于字数少的标题、图说、诗词和儿童读物。

> "It is common in books to increase the tracking between each character frame (i.e. loose setting) for the following cases" —— p.95

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-01 · 别用自夸形容词代替信息

`copy` · suggestion · `wenan-de-jiben-xiuyang`

**断言**：界面上不用「一流」「极致」「颠覆」「未来科技」这类自夸形容词充当信息。用户判断东西好不好，靠的是能核对的事实，不是形容词的声量。

> "它们觉得写上一个“一流品质”，人家就会相信它们是一流品质，它们认为说一句“未来科技”，大家都会认为那是未来科技" —— p.62
> "他的错误在于他不知道，感受不能通过告知来塑造，而需要以体验来传达。" —— p.140

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-02 · 界面文案先写成口语，别写成文件

`copy` · suggestion · `wenan-de-jiben-xiuyang`

**断言**：界面文案按「你会怎么跟人说话」来写，写完之后把书面语翻成口语。语气上的亲切，七成来自这一道翻译，不来自加「哦」「啦」。

> "要做到姿态上的亲切，非常重要的一点是要把书面语言变成口语。" —— p.295

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-03 · 文案不许读者猜

`copy` · suggestion · `wenan-de-jiben-xiuyang`

**断言**：文案要在第一遍读的时候就给到意思。需要读者转一道弯、猜一层意思才懂的（灯谜型），是毛病，不是机灵。

> "明白了“达”这个标准，你自然就会对各种灯谜型文案、灯谜型广告嗤之以鼻。" —— p.316
> "短是短了，可完全不能清楚地传达信息了，短有什么用呢？" —— p.317

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-04 · 一句里少用几个「的」

`copy` · suggestion · `fanyi-nai-dadao`

**断言**：一句话里连上三个「的」，先删到一个再说。删不动，就把定语拆成短句。界面文案尤其如此——这里没有空间给长定语。

> "少用“的”字，是一位作家得救的起点。" —— p.78
> "若是不加节制，出现太频，则不但听来琐碎，看来纷繁，而且可能扰乱了文意。" —— p.80

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-05 · 不拿「人们」当主语

`copy` · suggestion · `fanyi-nai-dadao`

**断言**：界面文案里不写「人们」。要泛指，用「大家」「人人」，或者干脆说清是谁。

> "“人们”实在是丑陋的西化词，林语堂绝不使用，希望大家也不要使用。" —— p.69

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-06 · 不用「作出」「存在着」这类空壳动词

`copy` · suggestion · `fanyi-nai-dadao`

**断言**：能用一个实义动词说清的，不用「作出」「进行」「存在着」「予以」这类空壳动词。它们不增加信息，只增加字数。

> "其实这些字眼的前面，或应删去这万恶的“作出”，或应代以他词。" —— p.50
> "句二十一中“存在着”三字，本来用一个“有”字已足。" —— p.51

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-07 · 能省就省「你的」「我们的」

`copy` · suggestion · `fanyi-nai-dadao`

**断言**：上下文能推出是谁的东西，就不写「你的」「我们的」。一句话里出现两次以上所有格，基本都可以删。

> "中文的代名词及其所有格，往往可以由常情或上下文推断，所以大半不用标明。" —— p.61

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-08 · 文采不是好文案的判据

`copy` · suggestion · `wenan-de-jiben-xiuyang`

**断言**：判断一句文案好不好，不看它漂不漂亮，看它有没有让人明白或动心。把「写得漂亮」当成标准，会系统性地奖励错的东西。

> "不是哪句文案写得越漂亮越有文采，广告就越好，不是画面做得越精美、字体选得越典雅，广告就越好。" —— p.135

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-09 · 不堆金句装态度

`copy` · suggestion · `wenan-de-jiben-xiuyang`

**断言**：不要为了让文案「有态度」而堆金句。一句能被单独摘出来传播的话，往往是它替作者完成了「显得深刻」这个任务，而不是替读者解决了什么。

> "很多广告里堆砌大量山寨王尔德、低配张爱玲式的金句，无非是为了完成这一任务。" —— p.147

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-10 · 不用大词空话代替想清楚

`copy` · suggestion · `wenan-de-jiben-xiuyang`

**断言**：不用大词、虚话代替思考。也不要用自己说不清含义的词——写的人不明白，读的人只会更不明白。

> "不能用一大堆胡编的大词、空洞的虚话来代替真正的思考。" —— p.298
> "有很多人会用自己不明白的词，放一些自己也说不清楚含义的成语、生僻词在文案里" —— p.337

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-11 · 改稿的合格线是减字不减义

`copy` · suggestion · `wenxin`

**断言**：改稿的合格线只有一条：字数少了，意思没少。删完如果信息也少了，那不叫简练，叫删坏了。

> "意义并没有减少，然而简练得多了。" —— p.60

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-12 · 词按约定搭配，不按字面拼

`copy` · suggestion · `yufa-xiuci-jianghua`

**断言**：一个词跟谁搭、不跟谁搭，是约定，不是字面意思推得出来的。界面文案里出现「病状康复」「提出决心」「拿起武装」这种搭法，读者不觉得作者有想法，只觉得哪里不对。

> "“病状”和“康复”配不拢，没有“康复”的是“身体”，不是“病状”" —— p.61

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-13 · 不生造词

`copy` · suggestion · `yufa-xiuci-jianghua`

**断言**：需要新词的时候，造词是可以的；但不能为了顺口把现成的词硬拉长，或者把四个字拼成成语的样子。界面文案里的「一键化」「智能赋能」「极简流畅」多半是这种硬凑。

> "如果用单音词“放”、“送”、“看”原很自然，硬凑成双音词，反而变得生硬了。" —— p.80

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-14 · 一句话别嵌一串漂亮词

`copy` · suggestion · `yufa-xiuci-jianghua`

**断言**：一句话里塞满形容词、四字格和比喻，读者看完只记得句子好看，说不出这功能干了什么——这就是堆砌。每个词单独看都没错，错在密度。

> "有一种很不好的风气，一句话不肯直截了当地说出来，总欢喜嵌上许多“漂亮”词语，装点成一座七宝楼台，让人看了，只觉得眼花缭乱，扑朔迷离。" —— p.250

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-15 · 一句话只留一种读法

`copy` · suggestion · `yufa-xiuci-jianghua`

**断言**：一句话读完之后，只能剩下一种理解。剩下两种、而且都讲得通，就是错——哪怕作者心里只有一种。

> "但是在这种情形之下，不能只求简练；为了避免含混，最好分开来说。" —— p.248

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-16 · 两面词要配两面句

`copy` · suggestion · `yufa-xiuci-jianghua`

**断言**：「是否」「能否」「有无」这类词一出现，句子就得对**两种情形**都成立。只说得通一半的，是搭配不上，不是写得简略。

> "“困难”是一面性的，“是否亏损”是两面性的，二者配搭不拢。" —— p.235

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-17 · 一句只说一个主语

`copy` · suggestion · `yufa-xiuci-jianghua`

**断言**：一句话只走一条道：开头用一种结构，中途就别换成另一种。中途换主语、换句式，读者读到后半句会重新找主语，找错就理解反了。

> "“小集会”是可以被“发现”的，但不能被“直接捣乱或割断电线”。" —— p.219

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CN-18 · 两个词说同一件事，删一个

`copy` · suggestion · `yufa-xiuci-jianghua`

**断言**：一句话里两个词表达同一件事，就是赘余。它不只是啰嗦：赘余的词语会把句子的组织撑松，读者要多花一步确认「这两个是不是一回事」。

> "赘余的词语，不仅无益，有时候还有害，它会破坏句子的组织" —— p.267

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
