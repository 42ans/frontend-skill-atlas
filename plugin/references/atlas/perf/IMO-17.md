---
id: IMO-17
type: rule
stance: suggestion
title: 首屏大图按 LCP 元素对待
summary: 最大的那张图决定首屏速度
domain: perf
scope: []
platform: web
detect: render
source_tier: book
evidence:
  - ref: image-optimization
    loc: "p.469 / Core Web Vitals"
    relation: quote
    note: 图片常是首屏最大的内容元素
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
首屏头图、商品主图这类「用户立刻看到的最大元素」通常就是 LCP 元素，不要把它当普通图片随意放大图：优先压缩、提供现代格式与响应式版本；若它对内容没有价值，直接删掉。

## 为什么
书的观察是：图片确实常有很慢的加载时间——在很多网站上，它们正是用户立刻看到的最大内容元素（p.469）。LCP 只看那**一个**最大元素，所以优化资源应该按这个目标分配，而不是平摊到所有图片。

## 体征
首屏 hero 图 2MB 未压缩；同屏还有三张更大的装饰图抢优先级；LCP 元素是一张装饰性插图。

## 修复
先测出 LCP 元素是哪一个，再对它单独优化：预加载 + `fetchpriority="high"` + 现代格式 + 正确尺寸；装饰性大图降级或删除。

## 正例反例
正例：hero 图 120KB AVIF，预加载；装饰图延后加载。
反例：所有图片同优先级，LCP 被一张插图拖到 4 秒。

## 证据与边界
> "Images can certainly have slow loading times. They’re frequently the largest contentful element immediately visible to users on many websites." —— p.469

边界：页面最大元素是文字块或背景图时，优化重点转到字体与服务器响应；这条要真测量才能定位元素，所以标 `render`。
