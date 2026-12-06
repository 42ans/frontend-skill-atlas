---
id: DSY-01
type: rule
stance: suggestion
title: 功能模式与审美模式分开判
summary: 一类回应用户要什么，一类管用户感觉如何
domain: system
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: design-systems
    loc: "p.90"
    relation: quote
    note: 功能模块对需求，知觉模式对直觉感受
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
系统里的条目分两类，判据不同：功能模式回应用户「要什么、需要什么」；审美模式管用户「凭直觉感到什么、怎么做」。两者不能互相代偿。

## 为什么
书把这两层并列写出来：功能模块反映用户想要与需要什么，而知觉模式关注用户凭直觉感到什么、做什么（p.90）。混在一起谈，就会出现用配色去解释「用户找不到保存按钮」，或用布局去论证「这个界面更高级」。

## 体征
评审时有人用「圆角更现代」解释一个功能改动；或者「用户找不到入口」被记成视觉问题，解决方案是加大字号。

## 修复
分开建两套规则：功能侧写「什么时候用它、用哪一个、点了发生什么」；审美侧写「轻重、节奏、质感、一致感」。两边各用自己的判据，不互相顶账。

## 正例反例
正例：按钮条目分两段——何时用按钮（功能），视觉响度排第几（审美）。
反例：把「主按钮用品牌色」当成「用户能认出这是主操作」的证据。

## 证据与边界
> "If functional modules reflect what users want and need, then perceptual patterns focus on what they feel or do intuitively." —— p.90

边界：书是并列，不是说审美次要；也不等于每条只能归一类——同一个模式可以两侧都沾，但判断标准必须分开写。
