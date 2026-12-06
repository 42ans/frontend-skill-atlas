---
id: RU-CL-01
type: rule
stance: suggestion
title: Web 色值优先用 HSL
summary: 面向 Web 的色值优先用 HSL，便于按明度与饱和度调
domain: color
scope: [web]
platform: web
detect: scanner
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.141 / Ditch hex for HSL"
    relation: quote
    note: 设计软件用 HSB，浏览器只认 HSL
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

做 Web 时优先用 HSL 来表达颜色：设计软件里更常见的是 HSB，但浏览器只支持 HSL。

## 为什么

原书：HSL 用色相、饱和度、明度三个「人眼直觉可感」的分量表达颜色，而 hex/RGB 里视觉上很接近的两个颜色在代码里毫无关联，改明暗时无从下手。

## 体征

token 文件里是一片 `#3b82f6` / `rgb(59,130,246)`；要加 hover 态只能靠吸色器重取一个值，同一色的 5 个变体在代码里互相看不出关系。

## 修复

把调色板写成 `hsl(H, S%, L%)` 形式，明暗变体只动 L 分量（如 60% → 52% → 44%），色相与饱和度沿用基准档。（这里的色值均为示例，应用值，非原书）

## 正例反例

- 正例：`--blue-500: hsl(217, 91%, 60%)`，`--blue-600: hsl(217, 91%, 52%)`，一眼看出只降了明度。
- 反例：`--blue: #3b82f6; --blue-hover: #2563eb;`，两个值的关系无从推断。

## 证据与边界

> "HSB is more common than HSL in design software, but browsers only understand HSL" —— p.141
> "if you’re designing for the web, HSL should be your weapon of choice" —— p.141

限定：原书的论据是浏览器只支持 HSL 这个当时的事实，且只与 HSB 对立；它没有讨论其他色彩空间，所以这条的适用范围就是 Web 色值书写，不外推到印刷或其他平台。
