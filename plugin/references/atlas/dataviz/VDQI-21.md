---
id: VDQI-21
type: principle
stance: suggestion
title: 图宜横长，不宜竖高
summary: 同等面积下，横向的图更好读、更容易比较
domain: dataviz
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.179 / Ch.9 Aesthetics and Technique"
    relation: quote
    note: 原书的取向：图形应趋向横向，长大于高
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
图形应当趋向横向，水平方向比垂直方向长。

## 为什么
横向的版面把时间与类别沿视线方向排开，读起来是「从左往右扫」这一条自然动作；竖向排列要读者上下折返，眼睛的移动成本更高，比较也就更慢。原书把「趋向横向」写成一般取向（p.179）。

## 体征
图表容器是竖高的（高 > 宽），时间轴在窄边；手机端把横向图压成竖版；每张图都占满整列宽度，高度却随内容拉到 800px。

## 修复
容器取宽高比 ≥ 1.3（应用值，非原书）；窄屏放不下时优先压缩高度、保持横向，或用横向滚动，而不是把图竖过来。

## 正例反例
正例：宽 640、高 360 的趋势图，时间轴铺满底边。
反例：宽 320、高 640 的柱图，柱子挤在底部一条。

## 证据与边界
> "Graphics should tend toward the horizontal, greater in length than height" —— p.179

边界：这是「趋向」，不是硬规则——某些数据本身是竖向的（层级的树、时间轴为纵轴的甘特图变体）可以例外。原文紧接着还给了一个量化取向，见 `VDQI-22`。
