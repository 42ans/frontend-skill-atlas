---
id: DATA-28
type: technique
stance: suggestion
title: 表格用单色饱和度编码大小
summary: 表格数值用单色深浅编码，极端值先跳出来
domain: dataviz
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.58"
    relation: quote
    note: 用饱和度给表格数值视觉线索
  - ref: storytelling-with-data
    loc: "p.58"
    relation: quote
    note: 减少心算、极端值更好找
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
在表格里可以用单一颜色的饱和度深浅来编码数值大小，读者不必逐行心算排序，极端值会先被看到。

## 为什么
原书：饱和度给出的视觉线索省掉了逐行比较数字的心算。

## 体征
金额或百分比整列都是同样的黑字，读者要从上到下逐个读数字才能找出最大项。

## 修复
给该列单元格加同一色相的底色，按数值映射饱和度（浅到深），并在表头配 LOW–HIGH 色标；不要换成彩虹色相。

## 正例反例
正例：一列百分比按同一蓝色由浅到深铺底，配 LOW–HIGH 色标。
反例：按数值逐个换色相，红橙黄绿排下来，读者不知道哪种颜色更大。

## 证据与边界
> "we can use color saturation to provide visual cues" —— p.58
> "To reduce this mental processing, we can use color saturation to provide visual cues, helping our eyes and brains more quickly target the potential points of interest." —— p.58

边界：本条与 DATA-04 不冲突：DATA-04 的边界已写明「同一色相的饱和度/明度被原书列为可承载相对值的通道（p.121、p.58），所以热图不违反本条」。本条用的正是同一色相的饱和度，不是给每个数值配一个色相；色标不能省（见 DATA-13），否则读者仍要猜深浅对应多少。
