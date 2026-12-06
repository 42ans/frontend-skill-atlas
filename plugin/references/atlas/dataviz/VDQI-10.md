---
id: VDQI-10
type: technique
stance: suggestion
title: 用白色网格线代替刻度
summary: 把数据条擦出白线，坐标位置比刻度标得更准
domain: dataviz
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.122 / Ch.6 Data-Ink Maximization"
    relation: quote
    note: 用数据自身擦出白色网格，比只剩刻度更精确地标出坐标
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
把数据条的一部分擦成白色网格线，标出的坐标位置比只剩刻度更精确。

## 为什么
刻度只在轴边出现，读者要横着把眼睛挪过去；白线直接穿过数据，位置一一对上。原书说这样比只剩刻线更精确地显示坐标（p.122），而且擦掉的那部分本来就是数据的一部分，信息没有丢——它换了一种显示方式。

## 体征
柱状图只有轴边几道刻线，网格被删干净后读数全靠目测；或者反过来，深灰网格压在柱子上，数据被切成碎片。

## 修复
把网格线画在数据层之上、用背景色（通常是白）描：柱子上开着等距白缝，缝的位置就是刻度。深色主题下用背景色而不是 `white`，否则白线会跳出来。

## 正例反例
正例：灰柱上开着白色细线，读数时顺着白线走。
反例：深灰网格压在彩色柱子上，柱子看起来像被切成几段。

## 证据与边界
> "Even part of the data measures can be erased, making a white grid, which shows the coordinate lines more precisely than ticks alone" —— p.122

边界：数据稀疏、柱子很细时，白线会把柱子切得太碎，这时保留一条主网格、其余靠标签更稳。另：白线只在柱体上成立，折线图、散点图没有可擦的面，别硬套。
