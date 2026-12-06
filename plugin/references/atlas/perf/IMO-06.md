---
id: IMO-06
type: rule
stance: suggestion
title: 首屏之外才懒加载
summary: 看不见的图片不该进入首次加载
domain: perf
scope: []
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: image-optimization
    loc: "p.106 / Measuring Image Performance"
    relation: quote
    note: 首屏外图片懒加载可缩短可交互时间
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
首屏之外的图片，用户当下看不到，不该进入首次加载；改成懒加载可以加快页面加载并缩短可交互时间。

## 为什么
书的说法是：懒加载首屏外的图片能加速页面加载、缩短可交互时间（p.106）。首屏之外的图片在用户滚动到之前没有价值，却要和首屏关键资源抢带宽与主线程。

## 体征
长列表页首屏加载了几十张头像；瀑布流一进页面就把所有图片排队下载；首次加载的图片数远多于可视区。

## 修复
首屏外的 `<img>` 加 `loading="lazy"`（原生），或用 Intersection Observer 控制；长列表配合虚拟滚动。

## 正例反例
正例：商品列表只加载首屏 4 张，其余滚动时再取。
反例：一进页面就把 80 张图全部排队。

## 证据与边界
> "Lazy-loading offscreen images can speed up page load time and reduce time-to-interactive." —— p.106

边界：这条只对**首屏之外**成立；首屏图懒加载会直接伤 LCP（见 `IMO-13`）。两条必须成对读，否则正好帮倒忙。
