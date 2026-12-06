---
id: DATA-30
type: rule
stance: suggestion
title: 底色用灰，黑留给最该跳出的
summary: 底色用灰不用黑，强调色在灰底上更跳
domain: dataviz
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.133"
    relation: quote
    note: 底色用灰，彩色对灰更跳
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
底色通常用灰而不是黑：强调色在灰底上的对比更强，黑色要留给真正需要跳出来的时刻。

## 为什么
原书：同一个彩色在灰底上比在黑底上更跳，因为灰底与彩色之间的反差更大。

## 体征
整页底色铺成纯黑，强调色再亮也像普通元素，读者找不到该先看哪一块。

## 修复
把页面或图表底色从纯黑改成中灰，黑色只留给标题或那一处要跳出的元素。

## 正例反例
正例：中灰底上只用一个亮色标出关键柱。
反例：纯黑底上再放亮黄强调，黄色和一堆灰字混在一起。

## 证据与边界
> "My base color is grey, not black, to allow for greater contrast since color stands out more against grey than black." —— p.133

边界：原文讲的是作者自己的图表配色习惯；在品牌要求纯黑的暗色主题里，要重新选强调色（见 DATA-23），不能照搬灰底。底色改灰后，文字对比仍需单独校验。
