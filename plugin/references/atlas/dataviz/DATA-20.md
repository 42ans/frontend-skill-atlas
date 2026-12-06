---
id: DATA-20
type: technique
stance: suggestion
title: 正负用蓝与橙
summary: 正向用蓝、负向用橙，避开红绿搭配
domain: dataviz
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.137 / 正负用蓝与橙"
    relation: quote
    note: 作者常用蓝表示正向、橙表示负向，以避开红绿
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

同时表达正负值时，正向用蓝、负向用橙，不用红绿这一对。

## 为什么

作者说自己常这样用：蓝给正向、橙给负向，以此绕开红绿。他把它当成一个可复用的默认选择，没有展开配色原理。

## 体征

涨跌数字一红一绿；正负柱只靠同色相的深浅区分，读者要靠猜判断方向；图例里的正负两项与语义色无关。

## 修复

定义两个语义色变量 positive / negative，正向取蓝、负向取橙（例如 #2E75B6 与 #ED7D31，应用值，非原书）；涨跌、盈亏、增减的图都引用它们，不再出现红绿。

## 正例反例

正例：利润增减柱状图，正柱蓝、负柱橙，图例写明「盈利 / 亏损」。
反例：同比涨跌用红绿双色，色觉障碍读者分不出方向。

## 证据与边界

> "I frequently use blue to signal positive and orange for negative" —— p.137

边界：红绿在部分场景有本地惯例（如股市涨红跌绿），沿用惯例时改成蓝橙反而增加学习成本，应另加符号或文字标明方向。（我们的判断）
