---
id: DATA-11
type: rule
stance: constraint
title: 折线只连连续数据
summary: 分类数据连折线，会暗示不存在的连续关系
domain: dataviz
scope: [web]
platform: any
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.61 / Ch.2 Choosing an Effective Visual"
    relation: quote
    note: 连线暗示的关系对分类数据不成立
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
折线只用来连连续数据；分类数据用折线，会暗示那些点之间存在未必成立的连续关系。

## 为什么
原书：折线最常用于连续数据，因为点被线物理连起来，这个连接会暗示点与点之间的关系，而分类数据并没有这种关系（p.61）。

## 体征
横轴是「华北 / 华东 / 华南 / 西南」这类无序类目，却画成折线，读者会以为中间存在某种过渡；或者把不同渠道的快照用折线连起来，暗示逐月变化。

## 修复
横轴是类目（无序或只有名义顺序）时换成条形图，横向条形最容易读（p.73）。只有横轴是时间或其他连续量时才用折线，时间点还要等距（p.62）。

## 正例反例
正例：五个区域的市场份额用横向条形排序列出。
反例：同样五个区域连成一条折线，读者以为区域之间存在趋势。

## 证据与边界
> "it implies a connection between the points that may not make sense for categorical data" —— p.61

边界：原书说的是 may not make sense，即分类数据上的连线通常没有意义，不是绝对禁令——有序类目（年龄段这类）在原书里被允许利用自然顺序（p.74），但仍以条形为主。时间轴上的等距是另一条约束（p.62），不在本条。
