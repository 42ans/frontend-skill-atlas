---
id: ICON-04
type: technique
stance: constraint
title: 斜线要比横竖线短
summary: 斜向笔画要短于横竖，等长会显长显重
domain: icon
scope: [web]
platform: any
severity: P2
detect: render
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.72 / Ch.5 Drawing for balance and consistency"
    relation: quote
    note: 斜线要比横竖短，如加号的斜杠
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
同一图标里，斜向笔画要比横竖笔画短，例如加号里的斜杠；等长会让斜线看起来更长更重。

## 为什么
原书把斜线长度与方形、圆的大小并列，作为同一类视觉重量修正（p.72）；p.73 还解释，抗锯齿会让斜向的笔画看起来比水平时更粗。

## 体征
加号的两笔一样长，斜杠冲出去一截；叉号比旁边的加号显得更大，图标重心歪向斜线。

## 修复
把斜线两端各收进一点，直到它与横竖笔画看起来等长；加号用「横竖等长、斜杠短一档」的比例。

## 正例反例
正例：加号的斜杠比横竖短一截，看起来却是等长的。
反例：加号四笔等长，斜杠视觉上更长，整个符号歪斜。

## 证据与边界
> "the diagonal bar needs to be shorter than a vertical or horizontal one, such as those in the plus sign" —— p.72

边界：原书只举了加号这类直线符号，没给斜线该短多少的数值；曲线与圆角不适用这条。
