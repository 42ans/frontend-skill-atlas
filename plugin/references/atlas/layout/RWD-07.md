---
id: RWD-07
type: rule
stance: constraint
title: 别把设计稿像素直接搬进 CSS
summary: 要搬的是比例关系，不是数值
domain: layout
scope: []
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: responsive-web-design
    loc: "p.48 / Ch.2 The Flexible Grid"
    relation: quote
    note: 要从像素转向比例
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
做流式布局时不要把手里的设计稿像素值直接译成 CSS；要看的是元素与容器之间的比例关系。

## 为什么
书的说法是要打破「把 Photoshop 里的像素直接翻译进 CSS」的习惯，把注意力放到设计背后的比例上（p.48）。像素是某个画布宽度下的一个快照；比例才是它在别的宽度下还能成立的部分。

## 体征
间距全是 8/16/24 的整数 px 却与字号无关；列宽写死 px；换宽度后所有留白都不成比例。

## 修复
先量出关系（「边距约为栏宽的 5%」「两栏比例 2:1」），再用百分比/`em`/比例单位表达；固定不变的（边框、圆角）才用 px。

## 正例反例
正例：栏宽 2:1，留白取栏宽的固定百分比。
反例：设计稿 1440 宽，全部尺寸照抄成 px。

## 证据与边界
> "we need to break our habit of translating pixels from Photoshop directly into our CSS, and focus our attention on the proportions behind our designs." —— p.48

边界：这条针对**参与伸缩**的尺寸；边框、圆角、图标这类不随宽度变的量用 px 是合理的（见 `RWD-05`：参与横向比例的留白才要用百分比）。
