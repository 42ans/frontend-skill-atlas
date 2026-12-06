---
id: IMO-09
type: rule
stance: suggestion
title: 用 w 描述符标出候选图宽度
summary: 告诉浏览器每张图有多宽，它才挑得对
domain: component
scope: []
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: image-optimization
    loc: "p.230 / Responsive Images"
    relation: quote
    note: w 描述符让浏览器按密度与视口选图
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
在 `srcset` 中用 `w` 描述符标注每张候选图的像素宽度，浏览器才能结合像素密度与视口大小挑出最合适的一张。

## 为什么
书的说明是：`w` 描述符告诉浏览器每张图的像素宽度，从而让它根据屏幕像素密度与视口大小等特征选出正确的图去取（p.230）。不写 `w` 而只写文件名，浏览器只能按默认假设选，往往选到过大或过小的一张。

## 体征
`srcset` 里全是 `... 1x`（密度描述符）却在为断点准备不同宽度；写了 `w` 却没有配套 `sizes`；同一 `srcset` 混用 `1x` 与 `640w`。

## 修复
给每个候选图写实际像素宽度（`640w`、`1280w`），并用 `sizes` 声明它在各断点下占多宽；`1x/2x` 与 `w` 两套描述符不要混用。

## 正例反例
正例：`srcset="a-640.jpg 640w, a-1280.jpg 1280w" sizes="(min-width: 60em) 50vw, 100vw"`。
反例：只有 `1x/2x`，却在断点处换不同宽度的图。

## 证据与边界
> "The w descriptor tells the browser the width of each image in pixels. This allows the browser to select the right image for retrieval, based on characteristics like the screen’s pixel density and viewport size." —— p.230

边界：这张图在布局中宽度基本固定、差异只在密度时，用 `1x/2x` 更简单；`w` 适合「显示宽度随视口变化」的图。
