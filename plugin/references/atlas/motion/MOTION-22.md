---
id: MOTION-22
type: rule
stance: suggestion
title: 先有动画规则再有单条动效
summary: 动效服从事先定好的一套规则时效果最好
domain: motion
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: animation-at-work
    loc: "p.51"
    relation: quote
    note: 一致性来自预先定义的规则集
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
界面动效只有在服从一套事先定好的规则时才最好——先有「动画语言」（缓动、时长、可动属性），再有具体某一条动效。顺序反了，做出来的是一堆各自合理的片段。

## 为什么
单条动效孤立看都说得过去，放在一起就互相拆台：曲线不一致、节奏不一致，用户读不出「这套界面有规律」。见 p.51。规则先行的价值不是整齐好看，而是让用户能靠规律预测下一次变化。

## 体征
同一个产品里，弹窗淡入、抽屉滑入、toast 弹入，三者曲线各写各的；隔两个版本新加的一处动效，时长与全站都不在一条线上。

## 修复
先定少数几档时长与曲线，写进 token 与文档；新动效只能从这几档里选，不合用就先改规则再落地。

## 正例反例
正例：设计系统里写明「系统发起用加速曲线、用户触发用减速曲线」，两处动效都从表里取。
反例：每个页面各自写 transition，谁写谁定，三个月后无人能说出全站规则。

## 证据与边界
> "UI animation works best when it conforms to predetermined sets of rules." —— p.51

边界：原文只说「要有一套事先定好的规则」，没规定几条、也没给标准值。这条不替你的项目定数值，只要求先有规则且被写下来。
