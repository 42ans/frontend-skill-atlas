---
id: RU-LY-06
type: rule
stance: suggestion
title: 用 max-width 管上限，别靠栅格列宽
summary: 给容器 max-width，只在视口小于它时才被迫收窄
domain: layout
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.89 / Ch.3 Layout and Spacing"
    relation: quote
    note: 原书主张 max-width 取代按列数切宽度
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
给元素一个 max-width 让它不要变得太大，只在屏幕小于这个宽度时才让它收缩。

## 为什么
原书指出的毛病是：列宽是流体的，于是会出现「中屏上这张卡片比大屏上还宽」的区间——宽度取决于屏幕，而不是内容需要多少（p.88–89）。既然 500px 是这张卡的最优宽度，有空间时就没理由让它更小。

## 体征
登录卡片在 1280px 屏上比在 1920px 屏上更宽；同一张卡在三个断点有三种宽度，而内容一直只有 500px 的量；为了迁就断点，卡片里出现过大的内边距。

## 修复
卡片/表单容器写 max-width: 500px（应用值，非原书；按内容定）+ width: 100%，页面居中用 margin-inline: auto；删掉按列数切换宽度的断点，只在视口小于 500px 时靠 width: 100% 自动收窄。

## 正例反例
正例：卡片 max-width 480px，宽屏居中，窄屏自动缩到视口宽度。
反例：大屏 6 列、中屏 8 列，结果中屏那张卡片反而更宽。

## 证据与边界
> "give them a max-width so they don’t get too large, and only force them to shrink when the screen gets smaller than that max-width" —— p.89

原书的例子是一张登录卡，讲的是「有明确最优宽度」的块。需要随屏幕铺开的多列看板、全宽表格不适用；这类界面该由列数决定宽度。
