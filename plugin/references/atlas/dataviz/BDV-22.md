---
id: BDV-22
type: rule
stance: suggestion
title: 切片凑成四分之一才用饼图
summary: 角度熟悉才估得准，否则读者读不出
domain: dataviz
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.309 / Part III 设计与重设计"
    relation: quote
    note: 25/50/75% 这类角度是熟悉刻度
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
饼图只在「要强调的那一片（或几片）合计落在 25%、50%、75% 这类熟悉角度」时才值得用；否则读者估不准面积与角度。

## 为什么
书的建议是把饼图用在切片合计等于这些「圆整数字」的时候——25%、50%、75%，因为这些角度是人熟悉的（p.309）。人对角度的估计精度远低于长度；百分比落在圆整刻度上时，读者靠熟悉的四分之一/一半/四分之三直接读出，不必真的测量。

## 体征
饼图里一片 37%；读者要靠标注才知道占比；两片 33% 与 35% 看不出差别。

## 修复
占比接近 25/50/75 时用饼图并标注；否则改用条形（长度编码），或直接写数字。

## 正例反例
正例：「移动端占 51%」用饼图，接近一半，一眼可读。
反例：「占 37%」用饼图，读者只能去读标注。

## 证据与边界
> "A pie chart is therefore perhaps best used when the value(s) of the slice or slices sums to one of these round numbers (25 percent, 50 percent, and 75 percent), for which the angle is familiar." —— p.309

边界：这条与 `BDV-21`（最多四片）是两个独立门槛——片数与圆整性都要满足，饼图才划算；不满足任一条就换条形。
