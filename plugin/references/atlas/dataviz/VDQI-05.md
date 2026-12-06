---
id: VDQI-05
type: rule
stance: constraint
title: 柱底不落在零，负值会被藏起来
summary: 轴起点画到负值处，负的那段就缩进柱子里看不见了
domain: dataviz
scope: [web]
platform: any
severity: P1
detect: render
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.51 / Ch.1 Graphical Excellence"
    relation: quote
    note: 原书例子：1970 的亏损被「柱底从负值起画」藏掉
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
柱状图的底端不画在零、而画在某个负值处，负的数值就被条形遮住了。

## 为什么
因为柱子从轴起点开始填充：起点在负值，零与负值之间那一段也成了柱身的一部分，亏损被画成了「一段较短的柱子」，看着像盈利。原书给的例子是 1970 年的负收入，被「底端从约 -420 万起画」藏了起来（p.51）。

## 体征
柱形图里全是正高度，数据里却有一段亏损；纵轴刻度从 -5 开始，第一根柱子仍有可观高度；正负值同图时，零线不在轴底。

## 修复
柱状图的轴从零起（`min: 0`），负值向下画。要强调变化幅度而非绝对量时，改用折线并明确标出纵轴范围（见 `VDQI-07`），不要用「从负值起画」的柱子。

## 正例反例
正例：柱状图零线在底部，亏损年份的柱子朝下。
反例：纵轴从 -5 开始，亏损年份的柱子仍有半截向上。

## 证据与边界
> "a negative income in 1970, which is disguised by having the bars begin at the bottom at approximately minus $4,200,000" —— p.51

边界：柱状图必须从零起；折线图不必（折线连的是连续量，零基线不是它的义务）。这条说的「藏负值」是柱状图特有的失真，别推广成「所有图都必须从零开始」。
