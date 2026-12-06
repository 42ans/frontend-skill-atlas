---
id: IMO-07
type: rule
stance: constraint
title: 不向用户发送超尺寸图片
summary: 多出来的像素是纯浪费的字节
domain: perf
scope: []
platform: web
severity: P2
detect: render
source_tier: book
evidence:
  - ref: image-optimization
    loc: "p.237 / Responsive Images"
    relation: quote
    note: 别发送比渲染版本更大的图
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要向用户发送比其屏幕上实际渲染版本更大的图片。多出来的像素不会让画面更清晰，只是多下载、多解码、多占内存。

## 为什么
书的说法是：要避免提供比用户屏幕上渲染版本更大的图片——更大的任何部分都会产生被浪费的字节，从而增加页面加载时间（p.237）。而按 DPR 提供更清晰的版本属于另一件事：那是**同屏像素密度需要**，不是「拿大图缩」。

## 体征
列表缩略图直接引用原图；同一个 `src` 服务所有断点；图片文件比显示区域大三四倍。

## 修复
按渲染宽度 × DPR 生成候选集，用 `srcset`/`sizes` 让浏览器选；服务端或 CDN 支持按参数缩放时，把尺寸交给 URL 参数而不是前端 CSS。

## 正例反例
正例：320px 的卡片给 320w/640w 两档。
反例：所有位置共用一张 2400px 原图。

## 证据与边界
> "Aim to avoid serving images larger than the version rendered on the user’s screen. Anything larger can result in wasted bytes that increase page load time." —— p.237

边界：必须为 2x/3x 屏保清晰度时，仍要按 DPR 给出对应版本的**渲染尺寸**——那不是「超尺寸」，是同一设备的另一档；「超尺寸」指的是超出该设备实际需要的像素。
