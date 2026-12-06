---
id: DATA-05
type: pattern
stance: suggestion
title: 灰底加一个强调色
summary: 图整体压成灰阶，只留一个颜色指路
domain: dataviz
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.133 / Ch.4 Focus Your Audience's Attention"
    relation: quote
    note: 作者的做法：灰阶底加单一强调色
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
视觉整体用灰阶做底，只挑一个醒目的颜色，把注意力引到想让受众看的地方。

## 为什么
原书：作者自己的做法是把图设计成深浅灰，再挑单一醒目的颜色去吸引注意力；底色用灰而不是黑，因为颜色在灰上比在黑上更跳（p.133）。颜色要用在想强调的地方，而不是为了有颜色而上色（p.163）。

## 体征
一张图里有五六个高饱和色，每根条一个颜色；或者彩色底纹上再加彩色强调，第一眼看不出该看哪。把强调色删掉，图的意思完全不变——说明颜色没在指路。

## 修复
把非强调元素（轴、网格、次要系列、注释）统一压到同一套灰阶上；只留一个强调色，只涂在那一个要受众先看的数据上。强调色选对红绿色盲友好的色相，作者常用蓝（p.133）。

## 正例反例
正例：十二个月的灰条里，只有未达标的那根是蓝色，标题点出它是缺口。
反例：十二根条各配一色，图例占了半屏，读者仍不知道重点是哪根。

## 证据与边界
> "I typically design my visuals in shades of grey and pick a single bold color to draw attention where I want it." —— p.133

边界：原文是 I typically，是作者的工作习惯而不是规范，所以写成建议。品牌色必须出现时，原书的办法是挑一两个品牌色当 look-here 线索、其余压成灰或黑（p.140）。多系列分类图不能只靠一个颜色区分全部系列——那时颜色是分类编码，不是强调。
