---
id: IDP-03
type: technique
stance: constraint
title: 只给读屏看的文字怎么藏
summary: 用 display:none 藏，读屏也跟着听不到了
domain: a11y
scope: [web]
platform: web
severity: P0
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.84 / A Blog Post"
    relation: quote
    note: 这些隐藏方式会同时剥夺视觉与听觉，不能用于隐藏文字
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
只想隐藏视觉呈现、仍要读屏播报的文字，不能用 display:none、visibility:hidden、height:0 或 width:0 来藏——那会把它在视觉和听觉上一起抹掉。

## 为什么
原书说这些做法会让元素「both visually and aurally」不可用（p.84）。视觉隐藏类需要一组特殊的属性组合，才能只移出视野而保留在可访问树里；书里把这类工具类列为「always recommended」。

## 体征
代码里用 `display:none` 包住「当前页」「（外部链接）」「商品全名」这类补充文字；读屏读链接时这些词消失，链接列表变成一串一模一样的「Buy Now」「了解更多」；视觉上完全正常，所以肉眼看不出问题。

## 修复
引入书里的 `.visually-hidden` 工具类：`position: absolute`、`width: 1px`、`height: 1px`、`overflow: hidden`、`clip: rect(1px, 1px, 1px, 1px)`（p.84），并把这个类放进全局样式表；需要隐藏的文字用这个类包裹，而不是 `display:none`。

## 正例反例
正例：`<a href="/about"><span class="visually-hidden">当前页：</span>关于</a>`。
反例：`<span style="display: none">当前页</span>`，视觉与读屏同时丢掉这句。

## 证据与边界
> "Using display: none;, visibility: hidden;, height: 0; or width: 0; wouldn’t work — it would make the span unavailable both visually and aurally." —— p.84

边界：真正不该被任何人感知的内容（重复的装饰文案、纯视觉占位）本来就该 `display:none` 或干脆不写进 DOM——这条只管「视觉上不要、听觉上要」的文字。书中另提醒：CSS 伪内容常会被读屏播报（p.66），别把视觉隐藏文字和伪内容当成一回事。
