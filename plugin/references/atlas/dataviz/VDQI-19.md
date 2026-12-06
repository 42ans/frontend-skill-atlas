---
id: VDQI-19
type: rule
stance: constraint
title: 小多图各帧用同一套设计
summary: 设计恒定，读者才会只看数据的变化
domain: dataviz
scope: [web]
platform: any
severity: P2
detect: render
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.163 / Ch.8 Data Density and Small Multiples"
    relation: quote
    note: 设计在各帧间保持不变，注意力才全部落在数据变化上
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
小多图的每一帧都沿用同一套设计，注意力才会完全落在数据的变化上，而不是设计的变化上。

## 为什么
读者读小多图靠的是「同一位置上的同一形状在变」（p.163）。一旦某帧换了颜色、轴范围或字号，视线就被设计变化拦下来，比较被打断——读者得重新学一遍怎么读这一格。

## 体征
12 个月的小图里，有的月份轴范围不同、有的系列换了颜色、有的一格高了 20px；每格都带自己的图例与标题格式。

## 修复
把轴域、刻度、色板、字号、留白全部提到外层容器统一设置，每一格只变数据。需要突出某一格时用外围描边或标题，不改格内设计。

## 正例反例
正例：36 格共用一套色板与轴域，只有折线的形状不同。
反例：每格按自己的最大值缩放，读者以为第 7 格暴增。

## 证据与边界
> "The design remains constant through all the frames, so that attention is devoted entirely to the shifts in the data:" —— p.163

边界：「设计恒定」指编码规则，不是像素完全一样——数据本身不同，线形自然不同。要让某格单独缩放时，在格内标出轴范围，并说明这是有意为之。
