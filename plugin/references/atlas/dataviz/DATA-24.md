---
id: DATA-24
type: technique
stance: suggestion
title: 标签用它所描述数据的颜色
summary: 标签与它描述的数据同色，让读者看出两者相关
domain: dataviz
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.113 / 标签用它所描述数据的颜色"
    relation: quote
    note: 标签与数据同色，是又一条「这两者相关」的视觉线索
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

让标签与它描述的数据同色，读者就能看出这两者相关。

## 为什么

作者把同色当成一条视觉线索：颜色相同，读者自然把标签归到那条数据上。这样不加引线、不查图例也能对上号。

## 体征

所有标签都是同一种深灰，读者靠位置猜它属于哪条线；折线末端标签与线色不一致；图例重复列出标签已经写明的名称。

## 修复

把标签颜色绑定到对应的系列色变量，换系列色时自动跟随；多系列时每个标签只取自己那条数据的颜色，不另设一套标签色。

## 正例反例

正例：三条折线的末端标签分别用各自的线色，读者一眼对上。
反例：所有末端标签都是黑色，读者要回看图例才知道谁是谁。

## 证据与边界

> "make the data labels the same color as the data they describe" —— p.113

边界：标签压在数据或复杂底图上时，同色会降低可读性；此时优先保证对比度，改用位置、引线或描边来建立关联。（我们的判断）
