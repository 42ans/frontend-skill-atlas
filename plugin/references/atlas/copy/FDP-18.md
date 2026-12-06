---
id: FDP-18
type: rule
stance: suggestion
title: 搜索按钮写明检索范围
summary: 「搜索」不如「搜索商品」
domain: copy
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.271 / Form Design Patterns"
    relation: quote
    note: 只检索商品时按钮写 Search products
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
搜索按钮的文案要说明检索范围。只搜商品就写「搜索商品」，而不是一个笼统的「搜索」。

## 为什么
书给的例子很具体：如果搜索只检索商品，那么按钮写成「Search products」更合适（p.271）。范围写在按钮上，用户就知道该不该在这里搜（比如「我的订单」到底搜不搜得到），也少一次空结果的挫败。

## 体征
全站只有一个「搜索」按钮，用户在里面搜订单号、搜帮助文档，都得到空结果；搜索框的占位符与按钮文案互相矛盾。

## 修复
按钮或标签写明范围（搜索商品 / 搜索文档 / 搜索订单）；如果确实全站可搜，就别加限定词，但要在结果页说明覆盖范围。

## 正例反例
正例：「搜索商品」+ 结果页写清只含在售商品。
反例：全站「搜索」，实际只搜商品，用户拿它搜客服文章。

## 证据与边界
> "If search only retrieves products, for example, then the button would be better labeled “Search products.”" —— p.271

边界：跨范围搜索（联合检索）不适合写单一范围；这时该在结果里分组说明类型，而不是在按钮上限定。
