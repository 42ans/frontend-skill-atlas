---
id: DATA-13
type: rule
stance: constraint
title: 热图必须配图例
summary: 条件格式上了色，就得给颜色到数值的说明
domain: dataviz
scope: [web]
platform: any
severity: P1
detect: render
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.59 / Ch.2 Choosing an Effective Visual"
    relation: quote
    note: 用条件格式上色时必须给图例
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
用条件格式或热图给单元格上色时，要同时给出颜色到数值的图例，否则颜色无法被解释。

## 为什么
原书：热图用颜色的饱和度承载数值大小；应用这类条件格式时，务必配一个图例帮读者解读数据（p.59）。原书举的例子是热图上的 LOW–HIGH 色标，颜色与条件格式的颜色对应（p.59）。

## 体征
一张按销售额上色的表格没有任何色标；读者不知道深色是高还是低，也不知道是绝对阈值还是相对排名。或者色标只有「低—高」两个词，没有方向。

## 修复
在表格旁或上方放一个连续色标，标出两端各代表什么（例如「低 ← → 高」并给出最小值和最大值），颜色与单元格用的是同一套。颜色之外保留数字：热图是在数字之上加线索，不是替代数字。

## 正例反例
正例：单元格保留百分比数字，上方一条蓝色渐变条写「LOW–HIGH」。
反例：数字被色块取代，没有任何图例，读者只能猜深浅。

## 证据与边界
> "always include a legend to help the reader interpret the data" —— p.59

边界：原书这句写在条件格式与热图的语境里，不是对所有图表类型说「一律要图例」——折线图的图例恰恰应该被直接标注替代（p.169）。颜色本身也有边界：单色饱和度对色盲友好，红绿渐变不友好（p.137）。
