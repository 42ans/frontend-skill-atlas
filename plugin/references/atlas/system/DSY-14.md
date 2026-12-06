---
id: DSY-14
type: rule
stance: constraint
title: 要牺牲目的才能合并就别合并
summary: 合并的成本是目的，那就不该合
domain: system
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: design-systems
    loc: "p.198"
    relation: quote
    note: 统一结构若以牺牲目的为代价，就是不该合并的信号
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
把多个元素合并成一个模式时，如果需要牺牲其中任何一个的目的才能统一结构，这就是「不该合并」的明确判据。

## 为什么
书把这个判断写成信号而不是感觉：如果你很难在不牺牲目的的前提下统一多个元素的结构，那说明它们本来就不该合并（p.198）。合并的价值在于减少重复，一旦代价是让某个场景失去它原本要解决的问题，省下的重复就变成了新的缺陷。

## 体征
合并后的组件用一长串开关区分场景，每个开关都对应原来一个独立组件；说明里写「A 场景请传 compact 并关掉 header」。

## 修复
先写下每个候选元素各自的目的；目的不同就保留两个模块，或用组合（容器 + 内容）而不是加深变体维度。

## 正例反例
正例：账单条目与营销卡片目的不同，保留两个模块。
反例：把警告、成功、营销横幅合成一个 `Banner`，再用 6 个属性区分语气。

## 证据与边界
> "if you struggle to unify the structures of multiple elements without compromising their purpose, it’s an indication that they shouldn’t be merged." —— p.198

边界：这不是「一律不合并」——目的相同的重复实现当然该合。判据是代价落在**目的**上，而不是落在实现细节上。
