---
id: BDV-15
type: rule
stance: constraint
title: 面积图必须从零起
summary: 它等于无限细的条形，基线不能挪
domain: dataviz
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.172 / Part II 图表类型"
    relation: quote
    note: 面积图当条形图处理，纵轴从零开始
review: unreviewed
modality_check: 原文用 should always start at zero（应当始终从零起）；本库记为约束，因为面积按填充高度编码，基线一挪比例就失真。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
面积图的纵轴必须从零开始。

## 为什么
书的推理链很短：面积图可以看成条形无限变细的条形图，而条形图的纵轴应当始终从零开始（p.172）。面积用「填充高度」编码量，基线一旦上移，填充的视觉面积就不与数值成比例——而面积图恰恰是靠这块面积说话的。

## 体征
面积图基线从 80 起，两个接近的值看起来差三倍；论文式「趋势放大」配面积填充；读者按填充面积估算量级。

## 修复
从零起；要突出变化幅度，改用折线（折线允许非零基线，见 `DATA-02`），并在轴标注上说明基线不是零。

## 正例反例
正例：同一组数据，量级比较用零基线面积图，趋势比较用折线。
反例：面积图基线从 90 起，制造「暴涨」的视觉。

## 证据与边界
> "You might think of the area chart as a bar chart where the bars have infinitely thin widths and thus, as we saw in the previous chapter, the vertical axis should always start at zero." —— p.172

边界：这条针对**面积/填充**编码；折线与散点不受此限（`DATA-02`：折线不必从零起）——编码方式不同，规则跟着不同。
