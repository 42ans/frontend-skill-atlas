---
id: VDQI-04
type: rule
stance: constraint
title: 横纵同时拉伸，失真会相乘
summary: 两个尺度一起动，误导不是相加而是成倍
domain: dataviz
scope: [web]
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.58 / Ch.2 Graphical Integrity"
    relation: quote
    note: 两个尺度同时变动时，失真带乘性
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
同一张图里横、纵两个尺度同时被拉伸时，失真的效果会相乘，而不是相加。

## 为什么
横向放大 m 倍、纵向放大 n 倍，图上一条线的斜率就变成原来的 n/m，读者对「增长有多快」的判断被这两个数一起改写。原书说这时的失真是乘性的（p.58）：你改两个旋钮，付出的代价是它们的积。

## 体征
同一份数据，换成又高又窄的画布（高度拉两倍、宽度压一半），曲线立刻显得陡；或者把时间轴压短、量值轴拉高，年化 5% 画成断崖上升。

## 修复
换画布尺寸时只动一个方向，或干脆不换：图表容器的长宽比随数据定（见 `VDQI-22`），缩放用容器等比缩放而不是各自拉伸。发布前把同一份数据在两个尺寸下并排看一遍，斜率的视觉差应当只来自数据。

## 正例反例
正例：响应式图表保持长宽比，窄屏时字号与留白一起缩。
反例：窄屏把时间轴压成一半宽、高度不变，趋势图变成悬崖。

## 证据与边界
> "As the two scales shift simultaneously, the distortion takes on multiplicative force." —— p.58

边界：这条针对「同一份数据、两个尺度都被改动」。只改一个尺度（例如重置纵轴范围）不在此条，那由零基线/截断的规矩管（见 `VDQI-05`）。3D 斜投影另算：它不是两个尺度，而是一整套假映射（见 `VDQI-14`）。
