---
id: BDV-20
type: rule
stance: constraint
title: 别用一对饼图比变化
summary: 读者要来回对照，才看得出哪里变了
domain: dataviz
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.307 / Part III 设计与重设计"
    relation: quote
    note: 即使切片很少，也避免成对饼图
review: unreviewed
modality_check: 原文用 I recommend avoiding（建议避免），不是禁令；本库记为约束，判据是「成对饼图无法直接比较构成」，边界里已允许单张饼图。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要用一对饼图比较两组构成的变化——哪怕切片很少。

## 为什么
书的建议是避免成对饼图，即使它们只显示少量切片：读者必须在这两张饼图之间来回看，才能判断各组数值有没有变化（p.307）。角度不像长度那样能直接叠放比较，跨图比较更是要靠记忆搬运。

## 体征
「去年 / 今年」两张饼并排；读者反复对照仍说不清哪一块涨了；两张饼的切片顺序还不一致。

## 修复
改用堆叠条（同宽、按同一顺序）、斜率图（slope chart）或直接标注变化的差值柱；必须用饼时只保留一张，另一组用标注给出变化量。

## 正例反例
正例：一条「去年→今年」的斜率图，每个类别一条线。
反例：两张饼图并排，切片顺序不同、颜色也不对应。

## 证据与边界
> "I recommend avoiding using pairs of pie charts, even when they show only a few slices. The reader must look back and forth between the two pie charts to see whether the values of the different groups changed." —— p.307

边界：成对饼图禁止的是**比较**；单张饼图讲一次构成仍可用（见 `BDV-21`：切片最多四片）。
