---
id: RU-CL-08
type: rule
stance: suggestion
title: 渐变的两个色相别隔太远
summary: 两端色相差超过约 30 度，中间那段会发脏
domain: color
scope: [web]
platform: web
detect: scanner
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.229 / Gradients"
    relation: quote
    note: 两端色相靠得近，中间才不会混出第三种脏色
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

做背景渐变时，两个端点色的色相相差控制在约 30 度以内；跨度越大，中段越容易混出不想要的色。

## 为什么

两端色相离得远，插值会在中间经过第三种色相：紫到黄会路过发褐的灰，品牌蓝到品牌橙会经过一段像淤青的绿。

## 体征

紫到黄的渐变中间有一条发褐的带；蓝到橙的按钮中段发灰绿；把渐变截成三张图看，中间那张单独看不出属于哪一端。

## 修复

把两端色相拉近到约 30 度以内，明度或饱和度的变化负责撑开对比；需要更强的跨度时，中间加一个过渡色再分段插值。（30 度来自原话，其余为应用值）

## 正例反例

正例：`hsl(210 …)` 到 `hsl(230 …)`，中间是干净的蓝紫过渡。
反例：`hsl(280 …)` 到 `hsl(45 …)`，中段发褐，整条渐变像脏了。

## 证据与边界

> "use two hues that are no more than about 30° apart" —— p.229

边界：讲的是背景与大面积填充的渐变；插画、图表内多色渐变不在此列。它是经验值，写得出的检查只是「色相差 >30° 且有渐变」的提示，不是错误。
