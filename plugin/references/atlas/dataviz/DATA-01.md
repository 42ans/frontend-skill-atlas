---
id: DATA-01
type: rule
stance: constraint
title: 条形图要有零基线
summary: 眼睛比的是条形端点，轴不从零就是假对比
domain: dataviz
scope: [web]
platform: any
severity: P0
detect: scanner
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.66 / Ch.2 Choosing an Effective Visual"
    relation: quote
    note: 条形靠端点长度比较，必须从零起
  - ref: storytelling-with-data
    loc: "p.68 / Ch.2 Choosing an Effective Visual"
    relation: quote
    note: 原书把零基线写成一条规则
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
条形图的数值轴要从零开始。眼睛比较的是条形的端点，轴不从零起就会得到虚假的视觉对比。

## 为什么
原书：条形好读，是因为眼睛比较各条的端点，一眼能看出谁最大、谁最小、差多少；横轴与纵轴的交点一旦不在零，端点之间的长度差就不再对应数值差（p.66）。p.68 直接把它称为一条规则：bar charts must have a zero baseline。

## 体征
纵轴从 90 起、最高值 100 的柱状图里，只差 2% 的两个类目看起来差一倍，最短的那根柱子几乎只剩标签。截断轴配「增长」类汇报最常见。

## 修复
把数值轴下限设回 0：ECharts 的 `yAxis.min: 0`、Chart.js 的 `beginAtZero: true`、Vega-Lite 的 `scale.zero: true`。差异太小、从零看又太平的时候，改用折线或直接标数值，而不是截断条形轴。

## 正例反例
正例：三种方案的成本柱状图，数值轴 0–500，最短的柱子照样看得见。
反例：同一张图把数值轴改成 400–500，第三名看起来是第二名的三倍，其实只差 4%。

## 证据与边界
> "it is important that bar charts always have a zero baseline" —— p.66
> "The rule we’ve illustrated here is that bar charts must have a zero baseline." —— p.68

边界：管的是条形/柱形（含堆叠、分组），不是所有图。折线不在此列（p.68），它的例外与附带条件另立两条。原书给的后果是 false visual comparison——读错差异，而不是不好看。面积图、气泡图这类用二维面积编码数值的图，原书没有讨论零基线问题，这里不引申。
