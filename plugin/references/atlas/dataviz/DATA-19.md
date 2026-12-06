---
id: DATA-19
type: rule
stance: constraint
severity: P2
title: 换色就是换信号
summary: 颜色一换读者就以为含义变了，只在表达变化时换色
domain: dataviz
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.136 / 换色就是换信号"
    relation: quote
    note: 换色本身就是一种信号，颜色一变读者就认为含义或分组变了
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

同一套图里配色保持不变；只有真要让读者读出「变了」时才换颜色。

## 为什么

作者把换色本身当成信号：变化一旦发生在颜色上，读者就假定含义也跟着变了。所以换色必须对应真实的语义变化，否则就是自己制造误读。

## 体征

同一张图里两个并无差别的系列各用一种色相；切换筛选或翻页后整张图换了一套配色；同一指标在不同图里一蓝一绿。

## 修复

在样式层定义一组图表色变量（系列色、语义色），所有图只引用这组变量；确需表达变化时只新增一个颜色，并在图例或注释里说明变化点。

## 正例反例

正例：全套图表共用同一组系列色，新增「预测」系列时才引入新色并加图例。
反例：同一指标在两张图里一蓝一绿，读者以为统计口径变了。

## 证据与边界

> "A change in colors signals just that—a change." —— p.136

边界：管的是同一套图或同一份报告内部的配色一致性；跨主题换底、换品牌时配色本就要重算，不在此列。（我们的判断）
