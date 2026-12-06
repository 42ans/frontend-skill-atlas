---
id: DSY-13
type: rule
stance: suggestion
title: 通用模块过多会让设计平庸
summary: 过度追求可复用，产出就是可预测的通用件
domain: system
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: design-systems
    loc: "p.197"
    relation: quote
    note: 泛用模块越多，设计越泛用
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
通用模块堆得太多，产出就是通用设计。过度追求可复用会把设计推向可预测的平庸——看上去哪里都适用，实际上哪里都不贴。

## 为什么
书只给了一句判词：「But too many generic modules lead to generic designs」（p.197）。逻辑是直白的：为了能塞进所有场景，模块必须抹掉每个场景的特征；抹得越多，剩下的就越没有针对性。

## 体征
所有页面都是同一套卡片网格；把「营销活动」「账号安全」「账单」三种用途完全不同的内容塞进同一个通用卡片；空状态、错误态也全都长一样。

## 修复
为高频、专用的场景保留专用模块；把复用当手段而不是目标。合并两个模块前先问一句「它们服务的是同一个目的吗」，答不上来就别合。

## 正例反例
正例：账单条目用专用模块（金额右对齐、状态徽标、操作收在行内），因为它每月被看很多次。
反例：为了「统一」，把账单也塞进通用卡片，金额与状态只能写在说明文字里。

## 证据与边界
> "But too many generic modules lead to generic designs." —— p.197

边界：书反对的是以通用性为目标，不是反对复用；同一目的的重复实现当然该合并。这条与 DSY-14（牺牲目的才合并就别合并）是同一条判据的两面。
