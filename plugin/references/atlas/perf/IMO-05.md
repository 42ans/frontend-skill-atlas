---
id: IMO-05
type: rule
stance: constraint
title: 按渲染尺寸出图
summary: 源图比渲染尺寸大 25KB 以上就算不合格
domain: perf
scope: []
platform: web
severity: P2
detect: render
source_tier: book
evidence:
  - ref: image-optimization
    loc: "p.105 / Measuring Image Performance"
    relation: quote
    note: Lighthouse 的尺寸审计口径
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
交付的图片要按实际渲染尺寸（把设备像素比算进去）裁切与压缩。渲染尺寸比实际图片小到 25KB 以上，就判为尺寸不合规。

## 为什么
书引用的是 Lighthouse 的审计口径：如果渲染尺寸比实际尺寸小 25 KB 或更多，这张图就算不合格（p.105）。多出来的像素用户看不见，却要下载、解码、占内存——这是最容易省掉的一笔开销。

## 体征
列表缩略图用的是一张 2000px 的详情图；移动端加载桌面图；`src` 只有一个尺寸、没有 `srcset`。

## 修复
按渲染宽度 × DPR 生成候选图，用 `srcset`/`sizes` 让浏览器自选；同时提供现代格式（AVIF/WebP）以进一步降体积。

## 正例反例
正例：卡片缩略图 320px 宽，提供 320/640 两档。
反例：所有位置共用一张原图，靠 CSS 缩到 25%。

## 证据与边界
> "If the rendered size is at least 25 kb smaller than the actual size, the image fails the audit." —— p.105

边界：25KB 是 Lighthouse 的判定线，不是设计标准；需要放大查看或可下载原图的场景不受此限。这条要真数据才能判（需要渲染尺寸与文件大小），所以标 `render` 而不是 `judgment`。
