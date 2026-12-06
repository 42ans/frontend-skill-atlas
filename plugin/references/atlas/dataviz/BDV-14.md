---
id: BDV-14
type: rule
stance: suggestion
title: 双轴的一条合法例外
summary: 同一度量的两种单位可以共用一图
domain: dataviz
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.164 / Part II 图表类型"
    relation: quote
    note: 展示同一变量如何映射到另一种单位
review: unreviewed
status: draft
conflicts:
  - storytelling-with-data（p.62 附近）：Knaflic 把「避免次坐标轴」当硬规则；本节给出例外——同一度量的单位换算（摄氏/华氏）可以共用一图。情境相同（双轴），结论不同，不裁决。
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
「不要用双轴」不是绝对禁令：当两条轴表示的是**同一个度量的两种单位**（摄氏与华氏），可以共用一图——那不是两个变量，而是一个变量的换算。

## 为什么
书的措辞是「可能的例外」：例外出现在展示单一度量的换算时，例如华氏与摄氏两种温度；这时我们不是在追踪两个不同变量，而是在展示一个变量如何直接映射到另一个（p.164）。判据因此很清晰：两条轴之间是否存在确定的换算关系。

## 体征
左轴「温度℃」右轴「温度℉」，两条曲线完全重合——这是合法用法；左轴「销量」右轴「满意度」，两条曲线交叉——这是被禁止的那种。

## 修复
先问「两条轴之间是否有确定换算关系」：有（单位换算）→ 可以共用，并在图注写明换算式；没有（两个不同变量）→ 改成分面小图、指数化或双图。

## 正例反例
正例：同一组温度的摄氏/华氏双轴，曲线形状相同、刻度对应。
反例：价格与评论数的双轴，让读者误以为二者走势相关。

## 证据与边界
> "A possible exception to the “no dual axis chart” rule is if you are showing a translation of a single measure, for example Fahrenheit and Celsius temperatures." —— p.164

边界：这是**冲突条目**——`DATA-14`（避免次坐标轴，来自 Storytelling with Data）把双轴当硬规则；本条只放宽「单位换算」一种情形，本库两边都收、不裁决。
