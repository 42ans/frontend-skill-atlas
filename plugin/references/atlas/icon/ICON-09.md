---
id: ICON-09
type: principle
stance: suggestion
title: 一套图标只用一种线宽
summary: 描边宽度、端点与风格要全篇一致
domain: icon
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.72 / Ch.5 Drawing for balance and consistency"
    relation: quote
    note: 尽可能统一描边宽度，避免风格冲突
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
同一套图标里尽可能保持描边宽度一致，避免混用互相打架的笔触风格。

## 为什么
原书把「一致的风格」列为让图标平衡的一部分（p.72）：单个图标尺寸对了，风格不统一时整排仍然看起来不齐。

## 体征
一套图标里有粗有细、有的圆头有的方头；同排比较时像从两个图标库里各拿了一半。

## 修复
定一条描边宽度和端点、转角规则，逐个改成同一套；确实需要粗细变化（例如用线宽暗示体积）时，让变化也在同一条规则里，而不是随手混。

## 正例反例
正例：整套同一描边宽度、同一端点，排在一起像一套。
反例：一部分用细描边、一部分用实心填充，同排看起来很乱。

## 证据与边界
> "Where possible, keep stroke widths consistent and avoid clashing styles" —— p.72

边界：原书说的是 where possible（尽可能），不是绝对；要强调某个图标时可以故意破格（p.73 举了 Flickr 在删除确认时换风格的例子）。破格应当是单点、有理由的，不是整套混用。
