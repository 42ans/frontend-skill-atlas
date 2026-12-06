---
id: BDV-16
type: rule
stance: constraint
title: 分箱宽度本身就是结论
summary: 太宽藏细节，太窄看不出形状
domain: dataviz
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.196 / Part III 设计与重设计"
    relation: quote
    note: 分箱宽度决定看到什么形状
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
直方图的分箱宽度不是格式细节，它是结论的一部分：分箱太宽会掩盖分布里的细节，太窄又看不出整体形状。

## 为什么
书的说法是：做直方图的一个关键考虑是分箱多宽——太宽的箱子会隐藏分布中的模式，太窄的箱子则会模糊分布的整体形状（p.196）。同一份数据换个箱宽，可能是单峰、双峰或一片锯齿；读者看到的是箱宽后的结果，不是原始分布。

## 体征
同一份数据换三个箱宽给出三种结论；图表没说箱宽；用分箱掩盖双峰（分宽了）。

## 修复
先用较细的分箱看形状，再选一个能讲清结构的宽度并标注出来；必要时并排放两个箱宽，让读者看到它的敏感性。

## 正例反例
正例：图注写明「每箱 5 分」，并附一张更细的对照小图。
反例：不说箱宽、只给一个漂亮的双峰图。

## 证据与边界
> "A key consideration in creating a histogram is how wide to set the bins. Bins that are too wide may hide patterns in the distribution, while bins that are too narrow may obscure the overall shape of the distribution." —— p.196

边界：书没有给「最佳箱宽」的数值——这是判断题；能做的诚实做法是**公开箱宽并展示敏感性**，而不是假装有一个客观值。
