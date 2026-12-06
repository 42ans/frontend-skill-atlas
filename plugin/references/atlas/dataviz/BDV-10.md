---
id: BDV-10
type: rule
stance: suggestion
title: 热图色阶按比较目的选
summary: 跨全部数值比 → 一条统一色阶；类目内比 → 每列各自色阶
domain: dataviz
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.128 / Part II 图表类型"
    relation: quote
    note: 哪条更好取决于读者的比较范围
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
热图用一条统一色阶还是每列各自色阶，取决于读者要做什么比较：跨全部数值比，用统一色阶；在类目内部比，用每列色阶。

## 为什么
书把这个选择还原成目的问题：哪种更好取决于目标——你是要让读者跨所有数值比较，还是在每个类目内部比较（p.128）。每列各自归一化会把「本周哪列整体都高」这个信息抹掉；统一色阶则会把列内的小差异压成一片同色。

## 体征
同一张热图里，深色既代表「某列里偏高」又代表「全表最高」；读者问「哪个地区整体最好」却只能看出列内相对值。

## 修复
先写下读者要问的问题，再选色阶：全局问题用统一色阶并在图例里标边界值；列内问题用逐列色阶，且在图注里明说「颜色只在列内可比」。

## 正例反例
正例：图注写「颜色表示全表范围内的周同比」，一条色阶通到底。
反例：逐列归一化却按全局口径解读，结论方向相反。

## 证据与边界
> "Which one is better depends on your goals. Do you want your reader to compare across all of the values or within each category?" —— p.128

边界：这条要求**选完要说明**——色阶口径不写进图注，读者会默认按全局理解；两种口径混用在同一张图里是不允许的。
