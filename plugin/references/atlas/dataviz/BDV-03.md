---
id: BDV-03
type: rule
stance: constraint
title: 不要用波浪断口截断条形
summary: 断点位置由作图者随意决定，没有依据
domain: dataviz
scope: [web]
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.86 / Part II Chart Types"
    relation: quote
    note: 断口位置任意，纯由作图者决定
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要用波浪断口（squiggle）截掉条形的一段来放大差异：断点放在哪里完全由作图者随意决定，没有任何依据。

## 为什么
原书这句话本身就是理由，而且用的是第一人称：截短条形长度这件事是完全任意的——「我可以把那些波浪线放在我喜欢的任何位置」，好把其余差异放大出来（p.86）。原书没有给断口位置任何技术依据，所以问题不是断口不好看，而是**读者无法从图上判断截掉了多少**。

## 体征
条形中段出现两道波浪线，线上下的条长被压缩；同一张图里有的条被截、有的没被截；图的标题强调「差距很大」。读者只能看到一个长度，无法还原真实比例。

## 修复
要放大同类差异，换图型而不是截条：改画点图（dot plot）或斜率图，差异靠点的位置表达；或者保留完整条形，把要强调的差值直接标在图上（数字标签、差值线）。纵向轴截断与条形断口是两件事，后者不能用「轴可以截断」来辩护。

## 正例反例
正例：三个方案成本接近，用点图呈现，三点的相对位置清楚，且没有隐藏任何长度。
反例：柱状图中段画两道波浪线，最短的那根被压掉 80% 的视觉长度，看起来与最长的那根差三倍。

## 证据与边界
> "Chopping the lengths of the bars is completely arbitrary—I can place those squiggly lines wherever I like to zoom in on the other differences." —— p.86

边界：管的是**条形/柱形长度被断口截断**这一种做法；折线的纵轴截断、对数轴不在本条范围内（各自另有依据）。「换点图或标差值」是**我们的推断，原书未说**——原书只判定了断口任意这一件事。与 `storytelling-with-data` 的关系：SWD 只谈纵轴截断，没谈 squiggle，本条补的是它没覆盖的形态，不是冲突。
