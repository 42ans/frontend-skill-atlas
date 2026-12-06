---
id: FDP-08
type: rule
stance: suggestion
title: 复杂流程一页一事
summary: 把流程拆成小块，每屏只做一件事
domain: component
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.72 / Form Design Patterns"
    relation: quote
    note: 一屏一事的定义
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
复杂流程要拆成小块、每屏只做一件事，而不是把所有字段塞进一页。

## 为什么
书的定义是：一页一事就是把一个复杂流程切成小块、分别放在各自屏幕上（p.72）。好处不是「看起来轻」，而是每屏只有一个判断点——用户不需要在一屏里同时决定五件事，也不会因为一处不确定就卡住整页。

## 体征
结账页一屏里有地址、发票、配送方式、优惠码、支付五组；用户在中段放弃后回来要重填；移动端一屏滚动超过三屏。

## 修复
按**决策点**切分：一步一个决策（地址 / 配送 / 支付），每步给「上一步 / 继续」的明确路径，并显示进度；把非决策的信息（订单摘要）收进侧栏或折叠区。

## 正例反例
正例：地址一屏、配送一屏、支付一屏，进度条显示 2/3。
反例：一个长页面从收货人填到支付，中途没有任何分段。

## 证据与边界
> "One thing per page is about splitting up a complicated process into small chunks and placing them on screens of their own." —— p.72

边界：拆页有成本——每多一页就多一次往返与一次加载，字段很少的流程硬拆反而更慢。判据是「这一屏是否需要用户同时决定多件事」。
