---
id: ICON-16
type: rule
stance: suggestion
title: 渐变只到几乎看不出
summary: 图标渐变的幅度要小到几乎注意不到
domain: color
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.88"
    relation: quote
    note: 细渐变几乎不被察觉，却加质感
  - ref: the-icon-handbook
    loc: "p.88"
    relation: quote
    note: 意识到有渐变，就说明太陡
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
渐变只该做到「几乎注意不到」的程度：一眼就能看出有渐变，说明它太陡了。

## 为什么
原书未展开；笔记只记了这条判定标准。

## 体征
图标从左上到右下明暗差一大截，缩到常规图标尺寸时像两块颜色拼起来的；放大看，渐变的两端甚至不属于同一色相。

## 修复
把渐变两端从「亮蓝到深蓝」收窄到同一色相的相邻两档，幅度一直降到「不盯着看看不出来」为止。

## 正例反例
正例：只在边框上一段几个百分点的明度过渡；反例：图标主体铺满一层明暗差一大截的斜向渐变。

## 证据与边界
> "We can also use subtle gradients on the borders too, which almost unnoticeably adds to the overall effect." —— p.88
> "It’s a good rule of thumb that if you are aware of the gradient, it’s probably too steep." —— p.88

边界：原文用 can，是「也可以用」，不是必须；纯色图标完全成立。品牌要求强渐变的场合属于另一套取舍，不受这条约束。
