---
id: VDQI-06
type: rule
stance: constraint
title: 换个长宽比，增长看着就变快
summary: 又高又窄的画布会把同一组增长画得更急剧
domain: dataviz
scope: [web]
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.62 / Ch.2 Graphical Integrity"
    relation: quote
    note: 原书拆穿一张图：高瘦的形状被用来强调快速增长
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
把图做成又高又窄的形状，会让同一组增长看起来更急剧。

## 为什么
原书拆的那张图（p.62）什么数据都没改，只是把画布换成又高又窄，于是「快速增长」的观感被做出来了。形状本身就在说话，读者不会去量斜率。

## 体征
同一份年度增长数据，在宽屏上是平缓上扬，在窄栏里成了陡升；对比两张不同时期的同款图，容器长宽比悄悄变了；移动端把图压窄、不压高。

## 修复
同一系列图固定长宽比（写进图表容器的 `aspect-ratio`），或按数据定形状（见 `VDQI-22`）。真要改尺寸就等比缩放；无法等比时，把纵轴范围一并调整回来，让斜率只看数据。

## 正例反例
正例：同一份数据在桌面与窄屏，长宽比一致，斜率观感相同。
反例：窄屏把 16:9 的图压成 4:5，季度增长看起来像翻了倍。

## 证据与边界
> "The tall shape here serves to emphasize the picture of rapid growth." —— p.62

边界：这条讲的是「不改数据、只改长宽比」造成的观感差异。数据本身有量级差异时，形状跟着数据走是对的（见 `VDQI-22`）。长宽比的量化建议原书在末章另给（约宽出五成，见 `VDQI-22`）。
