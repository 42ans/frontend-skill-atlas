---
id: BDV-05
type: rule
stance: suggestion
title: 点少或时间离散就用条形
summary: 时间序列不一定是折线
domain: dataviz
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.102 / Part II 图表类型"
    relation: quote
    note: 点少、或时间间隔是离散的，条形更合适
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
时间序列不一定用折线。两种情况优先用条形：数据点很少（比如只有五年），或时间间隔本身是离散的（比如「第一季度」）。

## 为什么
书给了两条判断：点少时，五根条形的额外墨迹让图更有视觉分量；间隔是离散区间（且观测少）时，也优先条形（p.102）。折线暗示连续、暗示中间有值——点少或区间离散时，这个暗示是错的。

## 体征
五个年度数据画成折线，读者以为中间有观测；季度对比用折线，线穿过两个季度之间的空白。

## 修复
点位少（约十个以内）或区间离散时用条形；只有在观测密集、且变化连续时才用折线。

## 正例反例
正例：五年营收用五根柱。
反例：五个季度用折线连起来，暗示季度之间有数据。

## 证据与边界
> "First, when there are few data points—for example, only five years—the extra ink in the five bars gives the graph more visual weight." —— p.102

边界：这与 `DATA-11`（折线只连连续数据）同向；点数多但采样稀疏时，条形会很密，改折线并标注采样点更清楚。
