---
id: TDM-14
type: rule
stance: constraint
title: 控件尺寸也要有上限
summary: 按钮大到像横幅，就没人当它是按钮
domain: layout
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: touch-design-for-mobile-interfaces
    loc: "p.270 / Ch.11 Designing by Zones"
    relation: quote
    note: 按钮可以大到不再被认成按钮
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
触控目标不只有下限，也有上限：按钮放大到超常规尺度后会被读成横幅广告，用户反而找不到那个操作。

## 为什么
书的原句是一个反常识的观察：按钮可以大到不再被识别为按钮（p.270）。尺寸本身携带语义——过大就脱离「控件」的形态线索（描边、圆形、位置、文字长度），变成一块宣传区。

## 体征
主行动按钮占满整行宽度、高度接近一整屏的十分之一；配色像活动横幅；用户问「在哪里提交」，而那个大块就是提交。

## 修复
主按钮保持在控件尺度（一行高度、明确的控件形态线索），需要更醒目时用对比色、留白与位置而不是无上限放大；超大区域若必须可点，仍要保留按钮的视觉特征。

## 正例反例
正例：主按钮通栏宽度但高度与圆角仍是控件形态，配一个明确动词。
反例：整块高 120px 的纯色区域，只有一个大大的图标，没有按钮形态。

## 证据与边界
> "Buttons can be so large that they are not recognized as buttons, for example." —— p.270

边界：营销落地页这类以视觉冲击为目的的页面可以放宽尺寸，但仍要保留可点线索；这条不容易与「目标要够大」对立——两者夹出一个区间，而不是一个方向。
