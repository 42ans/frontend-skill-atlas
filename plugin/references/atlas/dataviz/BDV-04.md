---
id: BDV-04
type: rule
stance: suggestion
title: 标签太长就转整张图
summary: 旋转图，不旋转标签
domain: dataviz
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.94 / Part II 图表类型"
    relation: quote
    note: 转图比转标签更干净，长度编码不变
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
横轴标签太长时，最干净的做法是把**整张图**转九十度（条形改为横向），而不是把标签斜着排或缩写。

## 为什么
书的方案是：转整张图——仍用同一个前注意属性（条形的长度），但轴标签现在是水平排列的，容易读且不影响对数据的理解（p.94）。斜排标签要扭脖子、缩写会丢信息，而转图只改了布局方向，没动编码。

## 体征
横轴标签斜 45°；标签被缩写成 `Jan`、`Feb`；词被截断成「用户转化…」。

## 修复
类别名较长时直接用横向条形图：类别在纵轴、长度在横轴，标签自然水平。

## 正例反例
正例：八个长类别名用横向条形，标签左对齐。
反例：竖条 + 斜 45° 标签 + 图例另放。

## 证据与边界
> "The most elegant solution is to simply rotate the entire graph. This still uses the same preattentive attribute—the length of the bars—but the axis labels are now aligned horizontally; they are easy to read with no effect on data comprehension." —— p.94

边界：时间序列的横轴是时间，转图会打断「从左到右的时间感」——这时改用缩写或减少刻度，而不是转图。
