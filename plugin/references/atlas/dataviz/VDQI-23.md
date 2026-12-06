---
id: VDQI-23
type: pattern
stance: suggestion
title: 小而杂的标注数据先进表格
summary: 规模小、不比较、标注又多的数据，通常该用表格
domain: dataviz
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.30 / Ch.1 Graphical Excellence"
    relation: quote
    note: 原书判据：小、非比较、高标注的数据通常属于表格
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
规模小、不作比较、标注又多的数据集，通常适合放进表格。

## 为什么
图的价值在比较与形状；只有几个数、彼此不比、每个都要精确标出来时，图把数字变成了位置，读者还得反查。表格直接给出数字本身，原书说这类数据「通常属于表格」（p.30）。

## 体征
三行数据做成三根柱子，柱顶还各写一个数字；每个条目都配了长标签与单位，图里塞不下；数据之间没有趋势或比例关系可看。

## 修复
先问「有没有要比较的量」：没有就做表。表格里数字右对齐、单位进表头、按数值排序；条目超过十几行再考虑图（见 `VDQI-17`）。

## 正例反例
正例：4 个套餐的价格与配额，做成 4 行表。
反例：4 个套餐画成 4 根柱子，价格差 5%，柱子看着一样高。

## 证据与边界
> "He was right: small, noncomparative, highly labeled data sets usually belong in tables." —— p.30

边界：原文用 usually，是经验判断，不是禁令——想强调「某一项特别大」时，几个数的图仍可能比表有力。数据量大、需要看趋势或分布时，这条不适用。
