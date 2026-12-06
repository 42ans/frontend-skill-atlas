---
id: RWD-08
type: rule
stance: constraint
title: width 100% 与 max-width 100% 不是一回事
summary: 前者强制撑满，后者只设上限
domain: layout
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: responsive-web-design
    loc: "p.56 / Ch.3 Flexible Images"
    relation: quote
    note: 两者对图片的作用方向相反
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
`max-width: 100%` 让图片永远不超过容器宽度；`width: 100%` 强制图片始终撑满容器。二者不可混用——后者会把小图放大到糊。

## 为什么
书的对照很清楚：`max-width: 100%` 是「不超过」，`width: 100%` 是「始终等于」（p.56）。前者是弹性上限，后者是硬拉伸；对本来就小于容器的图片、对视频与信息图，硬拉伸等于换了一次分辨率。

## 体征
80px 的图标在宽卡片里被拉成整行宽度；缩略图放到详情页后模糊；视频被拉成宽屏比例。

## 修复
图片与内嵌媒体统一用 `max-width: 100%`（必要时配 `height: auto`）；确实需要填满容器的地方（如封面图）再显式用 `width` 并接受拉伸。

## 正例反例
正例：内容区图片 `max-width: 100%; height: auto`，小图保持原尺寸。
反例：为兼容旧浏览器把 `max-width` 换成 `width`，整页缩略图被放大。

## 证据与边界
> "Whereas max-width: 100% instructs our images to never exceed the width of their containers, width: 100% forces our images to always match the width of their containing elements." —— p.56

边界：`width: 100%` 不是错的——封面、横幅这类本来就该填满的媒体正需要它。判据是「这张图的原始尺寸小于容器时，撑满是否可接受」。
