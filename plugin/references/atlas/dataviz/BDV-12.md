---
id: BDV-12
type: rule
stance: suggestion
title: 差距是重点就画差值线
summary: 人读的是两线最近处，不是垂直距离
domain: dataviz
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.155 / Part II 图表类型"
    relation: quote
    note: 线宽错觉让人低估垂直差距
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
两条线的差距不要靠读者目测。差距本身是要讲的度量时，直接画差值线（或差值柱）。

## 为什么
书点出的是「线宽错觉」：我们倾向于在两线**最接近**的位置估距离，而不是取垂直距离（p.155）。所以同一张图上，读者读出的差距系统性地偏小，而且不同位置的偏小程度还不一样——这不是精度问题，是错觉。

## 体征
两条几乎平行的线被读成「差不多」；读者要拿尺子比划；图上没有任何差值标注。

## 修复
把差距单独画成一列：差值折线（零基线）、差值柱，或在关键点上标注差值数值；原图仍保留两条线用来交代走势。

## 正例反例
正例：上图两条趋势线，下图一条「差值」柱，零线居中。
反例：只给两条线，让读者自己判断「差距在扩大」还是「没变」。

## 证据与边界
> "This is the line-width illusion at work: we tend to assess the distance between curves at the closest point rather than the vertical distance." —— p.155

边界：差距不是论证重点时不必加图——差值图会占掉版面；这条的前提是「差距是你想让读者看到的结论」。
