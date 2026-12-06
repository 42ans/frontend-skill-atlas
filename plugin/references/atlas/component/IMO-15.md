---
id: IMO-15
type: rule
stance: constraint
title: 背景图没有原生懒加载
summary: CSS 背景图用不上 loading，得换方案
domain: component
scope: []
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: image-optimization
    loc: "p.303 / Lazy-Loading Offscreen Images"
    relation: quote
    note: CSS 背景图无法使用 loading 属性
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
用 CSS 背景图承载**内容图片**时，不能指望 `loading` 属性延后加载；要么另做方案（如 Intersection Observer），要么改成真正的 `<img>` 以获得原生懒加载。

## 为什么
书一句话点破：CSS 里的背景图无法利用 `loading` 属性（p.303）。背景图由样式表触发下载，`<img>` 上的懒加载机制对无效——用背景图做内容时，「我已经加了 lazy」是个错觉。

## 体征
列表缩略图用 `background-image`，一进页面全部下载；`<div class="hero" style="background-image:...">` 上写着 `loading="lazy"`。

## 修复
内容图片一律用 `<img>`（可带 `alt`、可 `srcset`、可原生懒加载）；纯装饰背景才用 CSS，并控制其体积。

## 正例反例
正例：缩略图用 `<img loading="lazy" alt="…">`。
反例：缩略图写成 `background-image`，声称已优化。

## 证据与边界
> "Background images in css cannot take advantage of the loading attribute." —— p.303

边界：纯装饰性背景图（纹理、渐变）本就不属于需要懒加载的内容资源。判据要看「这张背景图是不是内容」，本库暂按人工判断，未做成扫描规则。
