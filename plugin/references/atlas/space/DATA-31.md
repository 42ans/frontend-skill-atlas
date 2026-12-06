---
id: DATA-31
type: principle
stance: suggestion
title: 留白把注意力推到有内容处
summary: 留白不是空的，它把注意力推向非空白处
domain: space
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.102"
    relation: quote
    note: 留白把注意力推向非空白处
  - ref: storytelling-with-data
    loc: "p.102"
    relation: quote
    note: 只有一件最重要的事，就让它成为唯一内容
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
留白可以被有意识地用来把注意力引向页面上非空白的部分；当只有一件最重要的事时，可以让它成为页面上唯一的内容。

## 为什么
原书未展开（给的是用法，不是原因）。

## 体征
单指标仪表盘把数字、说明、图例、导航挤在一起，读者不知道先看哪；核心数字周围没有空。

## 修复
把次要元素移出当前视口或压到页脚，让核心数字独占页面中央，四周留出大片空白。

## 正例反例
正例：一页只有一个大数字，其余全空。
反例：一页并排放六个指标卡，每个都在抢注意力。

## 证据与边界
> "space can be used strategically to draw attention to the parts of the page that are not white space" —— p.102
> "If there is one thing that is really important, think about making that the only thing on the page." —— p.102

边界：原文限定「strategically（有策略地）」；留白本身不自动产生强调，页面里若没有那唯一要突出的事，空白只是空。多指标并列时改用尺寸与位置排序，而不是靠留白。
