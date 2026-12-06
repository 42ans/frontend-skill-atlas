# 被五问闸门挡下的候选（Refactoring UI, p.102–252）

来源笔记：`extracts/refactoring-ui/notes/type-color.jsonl`（p.102–168）、`extracts/refactoring-ui/notes/depth-finish.jsonl`（p.173–252）。
页码为 PDF 页码。每条只记「第几问」挡下的，不记「感觉不好」。

---

## 1. 光源默认在上方 — p.173

- 原话：「Notice how the top edge of the panel is lighter?」
- 挡下原因：**第 3 问**（原话主张）。引文是就一张门板照片发的反问，本身不是可搬运的主张；笔记把它升格成「人眼会把上亮下暗读作凸起」，其中「会」的适用范围原书只给到那张图。
- 叠加：**第 4 问**（加戏）。原书随后说「that’s how our brains perceive it」，指的还是图里那块门板；写成普适的知觉规律属于我们补的因果。
- 处置：不入库。若要保留，只能写成 `type: tell` 的体征（上边缘比正面暗），而不是「所以人眼读作凸起」的规律。

## 2. 双层阴影各有分工 — p.186

- 原话：「they’re using each shadow to do a specific job」
- 挡下原因：**第 4 问**（加戏）。`they` 指前文「某个网站」，这句只在解释那个个案；笔记把它推成「讲究的阴影**常**由两层组成」，而原文没有任何频率限定词。原书真正给出的结构描述在 p.186–187（第一层大而软、偏移大；第二层紧而深、偏移小），可以支撑「双层各司其职」的机制，但撑不起「常」。
- 处置：不入库；机制部分已作为 `RU-DP-03` 的边界说明保留，未单独立条。

## 3. 色阶靠眼睛微调 — p.151

- 原话：「Trust your eyes, not the numbers.」
- 挡下原因：**第 3 问**（原话主张）。这是口号，没有对象、没有边界：改哪个分量、什么时候不该改、改到什么程度，都推不出来。
- 处置：不入库。它所在的上下文（先按固定档位体系起步，用起来再微调，但别频繁加档）已被 `RU-CL-03` 的边界段吸收。

## 4. 少于五种字重的字体不选 — p.109

- 原话：「Ignore typefaces with less than five weights」
- 挡下原因：**第 4 问**（加戏 + 指标被换）。原书的实际操作指标是按「number of styles」（字重 × 斜体的组合）筛到 10+，笔记把 weights 与 styles 混成同一个数，写成「五种字重（约十个以上样式）」，边界被改；原文还有一句「This isn’t always true, but as a general rule」，笔记写成约束口吻。
- 处置：不入库。这条在生成界面的场景里也无从执行（读者通常不能换字体家族）。

## 5. 别用占位图 — p.201

- 原话：「don’t design using placeholder images and expect to be able to take some photos with your smartphone and swap them in later」
- 挡下原因：**第 4 问**（加戏）。原话否定的是「以为之后能用自己的手机照替换」这个带条件的做法，笔记扩写成「不要用占位图做设计」的总体禁令。占位图本身原书并未禁止。
- 处置：不入库。

## 6. 留意自己不会做的决策 — p.250

- 原话：「Did the designer do anything here that I never would have thought to do」
- 挡下原因：**第 3 问**（原话主张）。反问句，主张落在读者的研习动作上，落不成界面可判定的断言，也给不出「违反时屏幕上长什么样」。
- 处置：不入库（同理，p.252 的「recreate that design from scratch」也按此处理）。

---

## 附：非闸门原因未采用的候选

以下通过了五问，只是这一轮篇幅不够，**不算被挡**，后续可再入库：
p.196 重叠图片加与背景同色的隐形边框；p.204 黑色半透明遮罩压暗亮部；p.206 文字阴影取大模糊、不加偏移；p.224 用强调色边框给平淡区块加色；p.235 空状态优先设计；p.229 渐变两色相相差不超过约 30°；p.240 相邻区块用一档底色差。
