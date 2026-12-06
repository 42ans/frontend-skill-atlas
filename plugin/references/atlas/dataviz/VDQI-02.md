---
id: VDQI-02
type: rule
stance: constraint
title: 编码维度不超过数据的维度
summary: 一维数据用一条长度编码，别同时给面积和高度
domain: dataviz
scope: [web]
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.68 / Ch.2 Graphical Integrity"
    relation: quote
    note: 数据有几个维度，图就只能用几个维度去承载
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
图里承载变量的维度数，不应超过数据本身的维度数。

## 为什么
原书同章的因果：用面积表示量级时同时改动两个维度，是初级错误（p.67）——读者从面积上读到的量，本来就不是数值的线性映射；而人对面积的感知又慢于数值本身（p.52）。维度一多，失真就有了两次机会。

## 体征
一维的销量用「宽×高」两个方向一起编码；三维柱体给每根柱子加了纵深；饼图加了厚度，做成 3D。数据只有一列，图上却有长、宽、体积三个量在变。

## 修复
回到一维：每个数值只占一个视觉维度（长度最稳），其余维度留给分类、标签、分组。要表达第二列数据，就换一种图（散点、小多图），不要在同一根柱子/同一个饼上加第三个维度。

## 正例反例
正例：一列销量，只画柱高；柱宽固定，图中没有纵深。
反例：同一列销量，柱子既拉高又拉宽，还是斜着画的立体柱。

## 证据与边界
> "The number of information-carrying (variable) dimensions depicted should not exceed the number of dimensions in the data." —— p.68

边界：说的是「信息维度」——颜色、位置这些**编码数据**的维度算在内；装饰性的阴影、边框不算维度，但也不该去模仿维度（见 `VDQI-14`）。二元数据当然用两个维度画（p.77 是个反例：把二元数据硬塞进单变量设计，图就纠缠不清）。
