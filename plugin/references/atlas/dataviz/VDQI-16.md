---
id: VDQI-16
type: rule
stance: constraint
title: 纵轴刻度不该多于数据点
summary: 刻度与标签比数据还密，是过密的纵向缩放
domain: dataviz
scope: [web]
platform: any
severity: P2
detect: render
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.115 / Ch.5 Chartjunk"
    relation: quote
    note: 原书点名：纵轴标记与标签多于实际数据点
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
纵轴上的刻度与标签数量超过实际数据点，就是过密的纵向缩放。

## 为什么
刻度是为读数服务的：点只有 5 个，读者不会从 20 条刻度里得到更多信息，只会让轴变重、数据变淡。原书把这类「标记与标签多于数据点」的纵轴算作 chartjunk 的一部分（p.115）。

## 体征
数据只有十几个点，纵轴每 5 个单位一条刻度、每条都带标签；Y 轴标签挤到要省略字号；网格线数量大于数据系列数量。

## 修复
刻度数控制在「两三个数据点之间一道」，标签再稀疏一档（每 2–3 道刻度标一次）。宁可少标，把「每个数据点都精确可读」交给 tooltip 或直接标注。

## 正例反例
正例：12 个月的数据，纵轴 4 道刻度、2 个标签。
反例：12 个数据点，纵轴 20 道刻度、20 个标签。

## 证据与边界
> "The overly busy vertical scaling shows more percentage markers and labels than there are actual data points." —— p.115

边界：这条针对**纵轴过密**这一种「忙」；横轴标签拥挤是另一个问题（斜排、隔项显示等），解法不同。数据点多到几百个时，刻度自然比点少，不存在这个问题。
