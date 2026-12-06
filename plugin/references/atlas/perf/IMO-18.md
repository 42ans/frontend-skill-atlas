---
id: IMO-18
type: rule
stance: constraint
title: LCP 预算 2.5 秒
summary: 首屏最大内容的绘制时间是硬预算
domain: perf
scope: []
platform: web
severity: P0
detect: render
source_tier: book
evidence:
  - ref: image-optimization
    loc: "p.465 / Optimize Images for Core Web Vitals"
    relation: quote
    note: LCP 应在 2.5 秒内出现
review: unreviewed
modality_check: 原文用 should occur within（应当发生在），是 Core Web Vitals 的判定线而非绝对禁令；本库记为 P0 约束，指的是「LCP 超出这条线即视为缺陷」，而不是说超过了就一定不可用。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
把 LCP 当硬预算：首屏最大内容必须在页面开始加载后的 2.5 秒内绘制。首屏图片的加载与渲染不能靠「晚点再加载」来赌。

## 为什么
书引的是 Core Web Vitals 的判定线：要有好的用户体验，LCP 应当发生在页面开始加载后的 2.5 秒内（p.465）。首屏最大元素在图片类页面上几乎总是那张图，所以图片的优先级、格式与预加载直接决定这条预算。

## 体征
移动端 4G 下 LCP 4.5 秒；hero 图在布局后才发起请求；LCP 元素被懒加载或被 CSS 背景图承载。

## 修复
识别 LCP 元素后单独优化：预加载、`fetchpriority="high"`、现代格式、按渲染尺寸出图；非图片的 LCP 则优化字体与关键 CSS。

## 正例反例
正例：hero 图预加载 + AVIF + 正确尺寸，LCP 1.8 秒。
反例：hero 图懒加载，LCP 5 秒以上。

## 证据与边界
> "To provide a good user experience, lcp should occur within 2.5 seconds of when the page first starts loading." —— p.465

边界：2.5 秒是**75 分位真实用户数据**的线，实验室单次跑分只作参考；这条要真测量才能判，所以标 `render`。
