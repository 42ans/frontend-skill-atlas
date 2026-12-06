---
id: DATA-25
type: rule
stance: suggestion
title: 图标题用深灰，纯黑留给强调
summary: 图标题用深灰，纯黑留给真正要强调处
domain: dataviz
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.169"
    relation: quote
    note: 图表标题几乎总用深灰
  - ref: storytelling-with-data
    loc: "p.169"
    relation: quote
    note: 纯黑留给「没有别的颜色时的强调」
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
图标题通常用深灰，而不是纯黑；纯黑留给没有其他颜色可用时、真正需要强调的那一处。

## 为什么
原书未在引文处展开；它把纯黑当作需要强调时才动用的颜色，深灰是标题的常规档位。

## 体征
每个图标题都用纯黑加粗，和坐标轴、数据标签抢注意力；图里真正该跳出的那一点反而没有颜色可用。

## 修复
把图标题的色值从纯黑改成深灰（应用值，非原书），纯黑只留给标题之外唯一要强调的元素。

## 正例反例
正例：深灰标题配一个纯黑或彩色的关键数据点。
反例：标题纯黑加粗，注释和重点数据也用纯黑，整张图没有落点。

## 证据与边界
> "I almost always use dark grey for the graph title." —— p.169
> "This ensures that it stands out, but without the sharp contrast you get from pure black on white (rather, I preserve the use of black for a standout color when I’m not using any other colors)." —— p.169

边界：原文是作者的个人习惯（almost always），不是所有图表都必须照做；品牌规定标题用纯黑时，靠字号与字重拉开层级即可。本条只管标题，不扩展到坐标轴文字。
