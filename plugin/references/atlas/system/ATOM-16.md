---
id: ATOM-16
type: principle
stance: suggestion
title: 单模式过载就拆
summary: 一个组件承担的职责太多，复杂度本身就是拆的理由
domain: system
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: atomic-design
    loc: "p.37 / Ch.2 Atomic Design Methodology"
    relation: quote
    note: 单个模式压太多复杂度，软件会难维护
  - ref: atomic-design
    loc: "p.37 / Ch.2 Atomic Design Methodology"
    relation: quote
    note: 简单组件更好测、更可复用、界面更一致
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
一个模式承担的职责太多就把它拆开；简单的组件更好测、更可复用，整个界面也更一致。

## 为什么
原书说给单个模式压上过多复杂度会让软件难以维护；简单的组件遵循「只做一件事并做好」，从而让测试更容易、复用更多、界面更一致。复杂度本身就是拆小的理由，不必等到出问题。

## 体征
一个卡片组件带一堆布尔开关：有图、无图、横排、竖排、带角标、可折叠；改一处间距要确认十几种组合；没人敢删任何一个开关。

## 修复
按职责拆：容器只管排版，角标、操作区做成独立件，与卡片组合使用。剩下的开关收敛成有限的几种变体，其余交给组合。

## 正例反例
正例：卡片与独立角标组合使用，卡片本身只有一种职责。
反例：一个组件用一堆开关覆盖所有场景，每次改动都怕碰坏别的组合。

## 证据与边界
> "Burdening a single pattern with too much complexity makes software unwieldy." —— p.37

> "creating simple UI molecules makes testing easier, encourages reusability, and promotes consistency throughout the interface" —— p.37

边界：原书没给「多少开关算过载」的阈值，判断依据是职责是否单一，不是数量。拆得太碎同样会增加组装成本，这个反方向原书没有讨论。
