---
id: RU-ST-02
type: principle
stance: suggestion
title: 先做低保真，别一开始就抠细节
summary: 早期别在字体、阴影、图标上纠缠，先把结构定下来
domain: layout
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.12 / Ch.1 Starting from Scratch"
    relation: quote
    note: 原书说早期别纠缠字体、阴影、图标
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
设计新功能的最早阶段，不要在字体、阴影、图标这类低层决定上纠缠。

## 为什么
原书的说法是：这些东西最终都会重要，但现在不重要（p.12）。刻意把细节挡在外面，是为了能快速试出一堆不同的版式想法；书里给的土办法是用粗马克笔在纸上画，因为马克笔画不出细节（p.12）。

## 体征
LLM 常见的错法：第一版就同时定了衬线标题字体、两三层 box-shadow、每个区块配一个图标，而信息顺序还是错的；挪一个字段，阴影和图标全要重排；Lorem ipsum 占位文案一直留到交付。

## 修复
第一版只写结构和文字：不引入自定义字体（用系统字体栈）、不写 box-shadow、不加图标；分组只用 1px 边框和灰阶底色。等信息顺序和分组确认下来，再统一加字体、阴影、图标。

## 正例反例
正例：第一版只有标题、字段、按钮和分隔线，系统默认字体。
反例：第一版就上衬线标题字、三层阴影、每块一个图标，内容还是占位文案。

## 证据与边界
> "it’s important that you don’t get hung up making low-level decisions about things like typefaces, shadows, icons, etc." —— p.12

原书限定的情境是「设计新功能的最早阶段」，不是永远不做细节——同一页就说这些东西最终都会重要。已有设计系统的产品里，字体、阴影、图标是既有约束，不是可推迟项：这时该做的是套用既有 token，而不是无视它们。低保证只约束「什么时候做」，不约束最后做成什么样。
