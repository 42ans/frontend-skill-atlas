---
id: ETS-07
type: rule
stance: suggestion
title: 以留白而非字号立威
summary: 体量感来自空白，不来自把字放大
domain: typography
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-elements-of-typographic-style
    loc: "p.61 / Structural Forms & Devices"
    relation: quote
    note: 气度主要来自空白
review: unreviewed
modality_check: 原文是「usually far more important」（通常重要得多），是倾向而非绝对；本库一律用 suggestion，断言里的「不要」指「优先别靠字号」，边界已排除信息密集页。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
标题与开篇不要靠加大字号撑场面，优先用克制的字号加上充足空白。体量感来自空白，而不是字的尺寸。

## 为什么
书说得直白：大字可以美也有用，但「稳」通常比尺寸重要得多，而稳主要由空白构成——在排版上，稳是用白空间做出来的（p.61）。把标题一路放大，得到的是压迫而非气势，正文被迫挤在更小的版面里。

## 体征
章节封面标题占满整行、上下几乎没有空白；每屏都在用最大的字；正文与标题挤在一起。

## 修复
先把标题周围的空白加倍，再考虑是否要放大字号；用位置（留白、居中、缩进）与字重建立层级，字号只做最后一步。

## 正例反例
正例：标题字号克制，上下留出两倍行距的空白。
反例：标题 64px，上下边距 8px，整块压在一屏顶部。

## 证据与边界
> "Big type, even huge type, can be beautiful and useful. But poise is usually far more important than size - and poise consists primarily of emptiness. Typographically, poise is made of white space." —— p.61

边界：这条针对「以体量立威」的页面（封面、开篇）。信息密集的列表页或首屏要展示大量内容的界面不能照搬——那里的空白会挤掉信息。
