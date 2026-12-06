---
id: RU-CL-10
type: rule
stance: suggestion
title: 背景图案与底的对比要很低
summary: 背景与图案的对比保持很低，别抢正文
domain: color
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.230"
    relation: quote
    note: 图案与背景低对比以保证可读
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
背景与图案之间的对比要保持很低，以保证可读性。

## 为什么
图案是底、文字是前景；底一抢眼，文字就退回背景里。

## 体征
正文压在明显的斜纹或大圆点底上，读两行就开始串行；把页面缩到 50% 看，图案比文字更显眼。

## 修复
把图案从「可见的深灰纹样」改到「与底色差几个百分点的浅纹」，或把图案缩到只出现在页头一块。

## 正例反例
正例：白底上几乎看不出的一层浅灰细网格，正文几乎不受影响；反例：深灰大理石纹上压小号正文。

## 证据与边界
> "Keep the contrast between the background and the pattern pretty low to ensure readability" —— p.230

边界：原文说 pretty low，没给数值，百分比得自己定并标注。这条针对装饰性图案；图案本身承载信息时（图表底纹、地图纹理），对比要按信息可读性另算。
