---
id: ETS-13
type: rule
stance: suggestion
title: 版心用上下限而非精算
summary: 少数几个界限就够，不必每个断点算一个比例
domain: typography
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-elements-of-typographic-style
    loc: "p.145 / Shaping the Page"
    relation: quote
    note: 页面尺寸是界限与总和的事，和谐点到即可
review: unreviewed
modality_check: 原文是「usually sufficient, and often better」（通常够用、往往更好），语气是建议；本库没有把它写成约束，断言也用了「即可」而不是「必须」。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
给主内容区定宽时，用少数几个上下限来约束即可；不要把每个断点都精算成某个比例。读者感到的是整体呼应，多算出的精度通常在可感知范围之外。

## 为什么
书的说法是：定页面的整体尺寸更像是在处理界限与总和，在这个范围里通常足够、而且往往更好——让结构上的和谐被暗示，而不是被强制（p.145）。把每个宽度都锁成黄金比例，成本高、收益低于噪声。

## 体征
断点表里有七八个精算宽度；相邻断点只差几十像素；为了对齐比例牺牲了内容需要。

## 修复
设一个最小宽度与一个最大宽度，中间用流式；只在排版真正崩掉的地方加断点，而不是在比例表好看的地方加。

## 正例反例
正例：`min-width: 20em`、`max-width: 34em`，中间靠百分比与 `clamp()` 过渡。
反例：为五个断点各算一个「完美」的栏宽比例。

## 证据与边界
> "Establishing the overall dimensions of the page is more a matter of limits and sums. In this realm, it is usually sufficient, and often it is better, if structural harmony is not so much enforced as implied." —— p.145

边界：这条适合长文容器；营销页、海报式版面里比例的视觉权重确实更高，不能只靠上下限。
