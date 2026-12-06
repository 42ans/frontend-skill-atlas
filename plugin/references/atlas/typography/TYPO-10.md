---
id: TYPO-10
type: rule
stance: constraint
title: 标题字号要跟语义层级走
summary: h2 与 h1 同尺寸，读者会以为进了新文章
domain: typography
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: on-web-typography
    loc: "p.104 / Ch.5 Headlines"
    relation: quote
    note: h2 与 h1 同尺寸会让读者误判文章结构
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

标题的视觉尺寸要与语义层级对齐：h1 大于 h2、h2 大于 h3。把 h2 设成和 h1 一样大，读者会以为另一篇文章开始了。

## 为什么

原书的因果是读者路径：语义标记本来就把 h1、h2 的角色分好了，视觉样式应当从最高的 h1 往下逐级加强这些角色，给读者一条穿过内容的路径；尺寸一旦与语义脱钩，这条路就断了。

## 体征

文章页 h1 与 h2 同尺寸，只有颜色不同；滚到第二节时读者以为进了新文章，回顶部确认自己还在原文。有的页面 h3 反而比 h2 大，按字号排出来的目录与真实结构对不上。

## 修复

把 h1–h6 写成严格递减的一串（相邻档至少差 15%，应用值，非原书），并让每一级标题在全站只对应一个尺寸；卡片标题这类非文档结构的标题另立一套，不要复用 h1 的档位。

## 正例反例

- 正例：h1 48 / h2 32 / h3 24 / h4 20，四档肉眼可辨且全站一致。
- 反例：h1 与 h2 都是 32px、h3 反而 36px，读者按大小排序得到的是错的目录。

## 证据与边界

> "If you set your h2 the same size as your h1, a reader may rightly think they’ve started a new article" —— p.104

原书这句是反例式警告，要求的是「视觉层级支撑语义层级」，没有规定每级差多少；同页它也说视觉权重不一定总等于语义权重，所以营销页里视觉更大的次级元素不算违规，只要读者仍能分辨角色。字号递减之外，标题与正文的区分还可以靠字重与对齐（见 TYPO-09）。
