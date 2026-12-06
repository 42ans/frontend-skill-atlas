---
id: RU-DP-04
type: technique
stance: suggestion
title: 分隔先用背景色差与阴影，别先用边框
summary: 相邻区块靠一档底色差或 box shadow 分隔；边框是最后手段
domain: depth
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.239 / Use fewer borders"
    relation: quote
    note: 底色不同时，box shadow 可替代边框
  - ref: about-face-4
    loc: "p.444"
    relation: paraphrase
    note: 多数分组靠间距上的差别就能做到，不必到处画框
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

需要在两个元素之间做分隔时，先别拿边框：轻微的底色差通常就够，要轮廓时 box shadow 也能像边框一样勾出形状，却更不抢眼。

## 为什么

原书：边框多了会让界面显得杂；阴影能起到同样的勾勒作用而更含蓄，相邻元素底色略不同也往往已经是所需的分隔。

## 体征

卡片、表格、侧栏、输入框全都描一条 1px 同色边；一屏数得出十几条线，反而分不出哪块更重要。

## 修复

先删边框，把相邻区块换成差一档的背景色；还需要轮廓时用 `0 0 0 1px` 的 box shadow 代替 border。（括号里的 1px 是应用值，非原书）

## 正例反例

- 正例：卡片去掉 border，改用 `background: hsl(220 20% 98%)` + `box-shadow: 0 0 0 1px hsl(220 15% 92%)`。
- 反例：三栏布局每栏都描 1px 灰边，栏与栏之间的线比栏内内容还醒目。

## 证据与边界

> "This approach works best when the element you are applying the box shadow to is not the same color as the background" —— p.239
> "Giving adjacent elements slightly different background colors is usually all you need to create distinction between them" —— p.240

限定：原书明说阴影替代边框的前提是元素底色与父背景不同；若两者同色，书里没给这条捷径，边框仍可能是对的选择。它也承认边框本身是有效手段，只是别滥用。

另见 about-face-4 p.444：多数分组用间距上的差别就能做到，比到处画方框更有效；边框仍是最后手段。
