---
id: BDV-07
type: rule
stance: constraint
title: 中性项别放在中线
summary: 放中间会错位，还会被读成「分到两边」
domain: dataviz
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.110 / Part II 图表类型"
    relation: quote
    note: 中性项放中央基线会让两组错位并误导
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
分歧条形图（左右分列正反意见）里，不要把「中性 / 无意见」这一项放在中央基线上。

## 为什么
书的判断是：把中性类别放在图的中央、沿竖直基线摆放，会造成两组之间的错位，并暗示中性回答被分到了两种情绪里（p.110）。中线是「零」的位置，中性项摆在上面，读者会把它读成「一半同意一半反对」。

## 体征
「中立 15%」横跨中线；左右两组的条从中性项的边缘起算，长度不可比；总量加起来超过 100%。

## 修复
中性项单独放一处（顶部或底部一条独立横条，或作为脚注），两侧只留正/负序列；如必须并列，把中性项放在一侧并明确标注。

## 正例反例
正例：左「反对」右「支持」，中性单独一条置顶并标「未表态」。
反例：中性条压在中线上，两侧条形从它的两端起算。

## 证据与边界
> "Placing the neutral category in the middle of the chart along the vertical baseline creates a misalignment between the two groups and implies the neutral responses are split between the two sentiments." —— p.110

边界：这条针对**分歧图**（两侧对立）；普通堆叠条把中性作为一段是正常的，那里中线不是「意见为零」。
