---
id: DATA-18
type: rule
stance: suggestion
title: 页边距不塞内容，也别拉满
summary: 留白是页面的边框，塞满就没有边界了
domain: space
scope: [web]
platform: web
detect: render
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.102 / White space"
    relation: quote
    note: 页边距保持干净；内容按自身需要定尺寸，不靠拉伸填满
modality_check: "原文 Margins should remain free of text and visuals；断言「保持无文字无图形」同强度，已核本条引文"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

页边距保持无文字、无图形；内容按自身需要的尺寸定宽，不要为了让页面「满」而拉伸。

## 为什么

留白把注意力推回内容，也把页面划出边界。塞满或拉满之后，读者分不清哪里是内容、哪里是容器，留白也就不再是信号。

## 体征

正文顶到浏览器边缘，只有 8px 呼吸；图表被拉成满宽，横轴分辨率稀释到读不出；页脚上方为了填满硬塞一张装饰图。

## 修复

先给页面定一个内容区（`max-width` + 水平内边距），元素在内容区里按需要定宽；空出来的地方让它空着，不要用图形或拉伸补。

## 正例反例

正例：内容区 720px 居中，两侧留白；小图表保持自然宽度，不拉满。
反例：整页 100% 宽、图表 `width: 100%`，数据点被拉成一片。

## 证据与边界

> "Margins should remain free of text and visuals." —— p.102

边界：原书讲的是报告与图表页。后台工具、密集表格这类以信息密度为先的界面，边距可以压缩，但「为了填满而拉伸」在任何界面里都不是好理由。
