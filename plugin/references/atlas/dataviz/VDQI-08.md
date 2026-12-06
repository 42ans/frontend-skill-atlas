---
id: VDQI-08
type: principle
stance: suggestion
title: 墨水要用来显示数据
summary: 墨的大部分应当携数据信息，并随数值一起变化
domain: dataviz
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.88 / Ch.4 Data-Ink and Graphical Redesign"
    relation: quote
    note: data-ink 的定义：随数据变化的那些墨
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
图上的墨，大部分应当用来呈现数据信息，并且随所表示的数值一起变化。

## 为什么
原书用「墨是否随数据变化」来区分 data-ink 与其余部分（p.88）：会随数值改变的是数据墨水，其余是坐标框、网格、装饰。数据墨水占的比例越高，同样的版面承载的信息越多，读者花在解码上的力气越少。

## 体征
把数据去掉，图还剩下大半——大块填充、粗边框、渐变背景、装饰性阴影；数据线很细，网格和标签很重；鼠标移到数据上时，唯一变化的只有 tooltip。

## 修复
先按下「数据」那一层：柱子、线、点用明确的粗细与对比；其余元素降级到灰阶、细线或直接删掉。改完问一句：把这些非数据元素全部去掉，图的结论是否还读得出来？读得出就删。

## 正例反例
正例：白底、细灰网格或无网格，数据线深、粗，标签贴在线端。
反例：深色渐变背景、粗白边框，数据线细得要靠图例找。

## 证据与边界
> "A large share of ink on a graphic should present data-information, the ink changing as the data change." —— p.88

边界：原文说 a large share，不是全部——坐标、标签、必要的网格也是墨，只要它们有理由（见 `VDQI-09`）。比例本身原书给了个可算的指标（data-ink ratio），这里只要求「大部分」。
