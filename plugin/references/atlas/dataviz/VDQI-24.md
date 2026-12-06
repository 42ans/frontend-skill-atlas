---
id: VDQI-24
type: principle
stance: suggestion
title: 表达量级，灰阶比彩色稳
summary: 灰阶自带视觉层级，彩色没有
domain: dataviz
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.148 / Ch.7 Multifunctioning Graphical Elements"
    relation: quote
    note: 原书的理由：灰阶有天然视觉层级
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
表现数量差别时，变化的灰阶比彩色更好。

## 为什么
灰阶只有一个变化轴（明度），深浅本身就排成了序，读者不需要学；彩色是三个维度（色相、明度、饱和度）同时在变，等距的色相不代表等距的量，深浅判断还受色差影响。原书说这正是灰阶的优势（p.148）。

## 体征
热图用彩虹色阶，同一量级在两端分成两种颜色；地图按数值上五六个色相；分类用的品牌色被拿去连续编码。

## 修复
连续量用单色阶（同一色相、明度递进）；要强调某一档，把那一档提亮或加深，其余压灰。分类（无序、有限几类）才用色相区分。

## 正例反例
正例：热图用同一蓝色系的 5 级明度。
反例：热图用红黄绿彩虹，中间值看着比两端更「安全」。

## 证据与边界
> "Because they do have a natural visual hierarchy, varying shades of gray show varying quantities better than color." —— p.148

边界：这条说的是「连续量级」的编码。分类数据、需要品牌辨识的场景仍可以用彩色；色盲友好的结论也来自明度差而不是色相差（见 `DATA-06`）。
