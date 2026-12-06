---
id: BDV-11
type: rule
stance: constraint
title: 轴端别正好贴住极值
summary: 端点卡在最大/最小值上，会暗示「到此为止」
domain: dataviz
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.153 / Part II 图表类型"
    relation: quote
    note: 端值等于数据极值时图会显得过紧
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
折线可以非零起轴，但不要让轴的端点正好落在数据的最大或最小值上。

## 为什么
书的观察是：这种画法让图显得过「紧」，并且会暗示数据不可能再低或再高——而实际情况很少如此（p.153）。端点贴住极值时，线条会顶到图表边缘，读者无法判断「还有没有空间」。

## 体征
最高点正好贴着顶端边框；最低点压着 x 轴；折线两端顶格，没有留白。

## 修复
在数据极值之外留出少量余量（让轴的范围略大于数据范围），并明确标注轴是否从零起；需要突出变化时用折线 + 非零基线说明。

## 正例反例
正例：数据 82–97，轴取 80–100，两端留白。
反例：数据 82–97，轴正好取 82–97，线顶满全图。

## 证据与边界
> "the axis does not start at zero and either the top or bottom value equals the minimum or maximum data value" —— p.153

边界：这条的前提是**非零基线**；条形图仍须从零起（`DATA-01`），那里不存在「端点贴极值」的问题。
