---
id: DATA-07
type: technique
stance: suggestion
title: 网格线能去就去
summary: 留下也只做细浅灰，不跟数据抢对比
domain: dataviz
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.109 / Ch.3 Clutter Is Your Enemy!"
    relation: quote
    note: 网格线能去掉就去掉，对比更强
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
网格线能去掉就去掉，去掉后数据对比更强、更突出；真要留下，也只做成细线浅灰，不跟数据抢注意力。

## 为什么
原书：如果受众需要用手指从数据追到轴，或者数据这样处理更有效，可以留网格线——但要细、要浅灰，不能和数据争夺视觉；能去掉的时候就去掉，对比更强（p.109）。

## 体征
深灰网格线比数据线还显眼，折线像画在格子纸上；或者横向、纵向两组网格同时开，图表被切成一格一格。

## 修复
先整个关掉网格线（多数图表库默认是开的）；确实需要读数辅助时，只保留值轴方向的网格，颜色用浅灰，线宽比数据线细一档。

## 正例反例
正例：白色绘图区，只有一条浅灰虚线标出目标值，数据线是唯一的深色元素。
反例：深灰网格铺满，数据线与网格线一样粗，眼睛先看到的是格子。

## 证据与边界
> "When you can, get rid of them altogether: this allows for greater contrast, and your data will stand out more." —— p.109

边界：原书给了保留网格线的条件（受众要顺着数据追到轴），所以是「能去就去」不是「一律去掉」。它没有给线宽和灰阶的具体值，「细一档」是应用做法，非原书。
