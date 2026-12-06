---
id: IMO-13
type: rule
stance: constraint
title: 首屏图不许懒加载
summary: 懒加载首屏主图，等于把 LCP 往后推
domain: perf
scope: []
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: image-optimization
    loc: "p.294 / Lazy-Loading Offscreen Images"
    relation: quote
    note: 首屏可见的图片不要懒加载
review: unreviewed
modality_check: 原文用 Avoid lazy-loading（应避免），不是 must；本库记为约束，指「首屏图片不得带 lazy」，边界里已说明按实际视口判断。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要懒加载首屏主图或关键图。只对首屏之外、需要滚动才会出现的图片做懒加载。

## 为什么
书把两种用法分开了：要立刻出现在视口里的图片不要懒加载；懒加载适合长列表（商品图、头像列表）（p.294）。首屏主图往往是 LCP 元素，懒加载会把它推迟到布局完成之后才发起请求——省下的流量换来的是首屏更慢。

## 体征
首屏 hero 图带 `loading="lazy"`；折线以下的图片与首屏图同样处理；LCP 元素是图片但请求发起时间明显偏晚。

## 修复
首屏图片用默认的立即加载（必要时配 `fetchpriority="high"` 与预加载），只给首屏外图片加 `loading="lazy"`。

## 正例反例
正例：hero 图立即加载并预加载，下方商品图懒加载。
反例：整页所有图片统一 `loading="lazy"`。

## 证据与边界
> "Avoid lazy-loading images that should appear in the viewport immediately. Use it for long lists of images: product shots, for example, or lists of user avatars." —— p.294

边界：「首屏」按**实际视口**判，不是按 1024 高度猜；桌面与移动的首屏不同，服务端统一套 `lazy` 是最常见的错法。本库暂按人工判断（要结合视口与图片位置），未做成扫描规则。
