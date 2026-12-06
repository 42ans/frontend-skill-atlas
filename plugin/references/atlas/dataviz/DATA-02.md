---
id: DATA-02
type: rule
stance: constraint
title: 折线不必从零起
summary: 折线读的是点在空间中的位置，不是长度
domain: dataviz
scope: [web]
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.68 / Ch.2 Choosing an Effective Visual"
    relation: quote
    note: 零基线规则明确排除折线
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
零基线这条规则不适用于折线图。折线读的是点在空间中的相对位置，不是从基线量起的长度，所以可以用非零基线。

## 为什么
原书：条形必须零基线，是因为眼睛比较的是从基线量起的长度；折线的重点落在点在空间中的相对位置上，因此可以接受非零基线（p.68）。

## 体征
把折线也强行从零起：一条在 3.2% 到 4.1% 之间波动的留存率曲线被压成贴着底边的一条平线，趋势全部消失；反过来，把折线截到 3.9%–4.1% 又被当成违规改回去。

## 修复
处理折线的截断之前先问：读者要判断的是趋势，还是绝对量级。要趋势就允许非零基线，但按非零基线的要求标出缩放；要绝对量级就回到零，或者改用条形。

## 正例反例
正例：月度留存率 3.2%–4.1% 的折线，纵轴从 3% 起。
反例：同一组数据被「规范」成从 0 起，曲线贴底，读者以为留存率没有变化。

## 证据与边界
> "Note that this rule does not apply to line graphs." —— p.68

边界：这是对零基线规则的排除，不是「折线随便截」。原书紧接着要求谨慎、说明非零基线、别过度放大（p.68），那一条单独成条。散点图、点图原书没谈，不引申。
