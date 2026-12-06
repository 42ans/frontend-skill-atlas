---
id: VDQI-22
type: technique
stance: suggestion
title: 没有别的依据，就宽出五成
summary: 横向图形默认做成宽比高多约 50%
domain: dataviz
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.183 / Ch.9 Aesthetics and Technique"
    relation: quote
    note: 原书给的默认取向：约宽出五成
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
没有其他依据时，把横向图形做成宽度比高度多约 50%。

## 为什么
原书先给取向（横向，`VDQI-21`），再给一个默认比例（p.183）：宽高比约 1.5 是「不知道选什么时」的起点。它同时说数据的性质暗示了图形该有的形状，就照那个形状做——所以这是默认值，不是定额。

## 体征
图表容器是正方形或竖高的，没有任何数据上的理由；同一产品里每张图的宽高比都不一样，因为都是随容器拉伸。

## 修复
默认 `aspect-ratio: 3 / 2`（宽比高多 50%）；数据本身有明显形状（长序列、短分类）时按数据改，并把理由写在注释里。

## 正例反例
正例：3:2 的默认画布，时间序列铺满宽度。
反例：1:1 的方图里塞 24 个月的数据，标签被迫斜排。

## 证据与边界
> "Otherwise, move toward horizontal graphics about 50 percent wider than tall:" —— p.183

边界：原文是 about 与 Otherwise——默认值，且以「没有其他依据」为前提。宽屏上做成 2:1、3:1 并不算违规，判断依据是数据形状与可读性，不是这个数字本身。
