---
id: MOTION-10
type: rule
stance: constraint
title: 动效必须有目的
summary: 每个动效都要说得出存在的理由，并挂到设计结果
domain: motion
scope: []
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: designing-interface-animation
    loc: "p.63 / Have a Known Purpose"
    relation: quote
    note: 书称这是界面动效的第一条规则
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
界面动效的第一条规则是：每个动效都必须有一个存在的理由，而且这个理由要能挂到一个设计结果上。

## 为什么
书把它称作 the very first rule，并给了两层目的：可以是具体功能目的（把用户视线引到状态变化上），也可以只是传达品牌性格；但说不清不算目的（p.63）。理由很直接：动效要么在帮忙，要么在挡路，而「好看」本身不是可辩护的目标。

## 体征
评审时问「这段为什么在动」，回答是「感觉更有生气」；或者一个弹窗同时淡入、缩放、位移，三段各有各的缓动，却都说不出各自解决什么。

## 修复
给每条动效写一行「目的 + 设计结果」（例如「让用户看到商品已加入购物车」）；写不出来的先删掉，再讨论要不要重做。

## 正例反例
正例：表单提交后按钮内变成加载态，目的写得出：告诉用户提交已受理。
反例：卡片列表加载时逐个淡入，问起来只能说「这样比较高级」。

## 证据与边界
> "The very first rule of interface animation is that all interface animations must have a purpose for being there." —— p.63

边界：目的属于设计意图，脚本判不了，只能靠评审。书也允许目的只是「传达品牌性格」，所以「没有功能作用」不等于「没有目的」，不要把这条读成只认功能。
