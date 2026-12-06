---
id: CLR-04
type: tell
stance: suggestion
title: 极高对比也会伤可读性
summary: 纯黑配纯白的极值对比，对部分读者反而更难读
domain: color
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.58 / 极高对比也会伤可读性"
    relation: quote
    note: 对某些用户而言，极高的对比反而会降低可读性
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

极高对比（例如纯黑配纯白），对一部分读者反而更难读。

## 为什么

作者的理由是读者差异：同一组极值配色，对多数人清楚，对一部分人却会降低可读性。所以对比不是越大越好，而是有个合适的区间。

## 体征

- 长文用纯黑底纯白字，读几行就眼花，读者主动调低屏幕亮度。
- 细字重在高对比下边缘发毛，笔画粘在一起。
- 用户开了系统的低对比或护眼模式，或装阅读模式插件。

## 修复

正文避开 #000 与 #fff 的极值，改用近黑配近白，把对比留在满足最低可读要求的区间，而不是顶到最大（应用值，非原书）。

## 正例反例

正例：正文 `#1f2328` on `#f7f7f5`，标题再压深一档。
反例：全站 `#000` on `#fff`，连 12px 正文也一样。

## 证据与边界

> "very high contrast can actually diminish readability for some users" —— p.58

边界：说的是对比过高的上限问题，不是让人放弃对比度下限；最低对比要求仍要满足。
