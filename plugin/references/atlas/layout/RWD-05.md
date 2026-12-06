---
id: RWD-05
type: rule
stance: suggestion
title: 流式网格里别用固定 px 留白
summary: 固定内边距会做出对不齐比例系统的沟槽
domain: layout
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: responsive-web-design
    loc: "p.41 / Ch.2 The Flexible Grid"
    relation: quote
    note: 固定 padding-left 与流式网格对不齐
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
在流式（按比例伸缩的）网格里，横向内边距与留白沟槽不要用固定 px；固定值会做出与整体比例系统对不齐的沟槽。

## 为什么
书说得具体：固定值的 `padding-left` 会产生一道与管理整个流式网格的其余比例都对不上的 gutter（p.41）。其余元素都按容器百分比伸缩，只有这道沟槽是钉子，容器一变宽窄，比例关系就断了。

## 体征
窄屏时内容与容器的左右间距明显不是同一比例；宽屏时那道固定留白显得细得可疑，像排版事故。

## 修复
把横向留白也改成按容器计算的百分比（除数是**元素自身宽度**，见 RWD-06），让沟槽随网格一起伸缩。

## 正例反例
正例：卡片内边距写成元素宽度的百分比，与列宽同比例。
反例：卡片内边距固定 24px，列宽却是 30%，两者比例随视口漂移。

## 证据与边界
> "But a fixed value for that padding-left would create a gutter that doesn’t line up with the rest of our fluid grid." —— p.41

边界：垂直方向的固定间距不受此限（纵向比例通常不随宽度变）；这条针对的是参与横向比例的那部分留白。
