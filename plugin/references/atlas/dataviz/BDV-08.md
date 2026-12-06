---
id: BDV-08
type: rule
stance: suggestion
title: 类别多用点图省墨
summary: 条形多了会糊，点加连线更轻
domain: dataviz
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.112 / Part II 图表类型"
    relation: quote
    note: 类别多时点图比条形更清爽
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
类别很多、条形图会显得墨重杂乱时，改用点图（点加连线）——比较更轻，留白更多。

## 为什么
书的说法是：点图是比较类别的轻便办法，尤其在类别很多、条形会给页面添加太多墨迹与杂乱的时候（p.112）。条的宽度是有必要的墨，但类别一多，这些宽度就变成噪声，压过了长度本身。

## 体征
二十个类别的条形图挤成一片；条宽比留白还大；读者找不到组与组之间的分界。

## 修复
改用点图：每个类别一个点，必要时按组连线；类别的排序保持稳定（见 `BDV-01`）。

## 正例反例
正例：三十个国家的指标用点图，按数值排序。
反例：三十个类别的横向条形，条与条之间没有呼吸。

## 证据与边界
> "The dot plot is an easy way to compare categories—especially many categories—when bars might add too much ink and clutter to the page." —— p.112

边界：点图弱化了「量的长度直觉」，绝对值比较不如条形直观——类别不多时仍优先条形（`BDV-05`）。
