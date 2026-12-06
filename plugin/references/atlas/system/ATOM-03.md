---
id: ATOM-03
type: rule
stance: constraint
title: 新组件先按一次性处理
summary: 入库前先答：一次性需求，还是别的应用也用得上
domain: system
scope: []
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: atomic-design
    loc: "p.143 / Ch.5 Maintaining Design Systems"
    relation: quote
    note: 加模式要小心，先判断是不是一次性
  - ref: atomic-design
    loc: "p.143 / Ch.5 Maintaining Design Systems"
    relation: quote
    note: 原书建议默认按一次性，直到别的团队也要
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
新组件进系统库之前，必须先回答一个问题：这是一次性需求，还是别的应用也用得上；答不上就先不进库。

## 为什么
原书说往库里加模式要小心：每个念头都变成一个新模式，系统会胀成没人管得住的西部。它给的门槛问题是「一次性，还是能被别的应用复用」，并给了一个更保守的默认：先当一次性，直到另一个团队碰上类似用法、看着第一个应用说「我也要这个」。

## 体征
库里有七八个只在某一个页面出现过一次的卡片变体；每个需求的默认动作都是「加个组件」，没人问过它会否被复用；同一个卡片因为两个团队各提一次需求而存在两个名字。

## 修复
把入库判断写进请求流程：新需求先在本应用内按一次性实现，等第二个团队或第二个产品也要用它，再提升为库里的模式。提升时按结构重命名，并把原始需求写进条目。

## 正例反例
正例：活动页的倒计时条先留在活动页，第二个产品也要时再收进库。
反例：每个活动页的倒计时条都独立做成组件入库。

## 证据与边界
> "It's worth asking if this is a one-off situation or something that can be leveraged in other applications." —— p.143

> "Perhaps you may want to assume a one-off until a different team encounters a similar use case." —— p.143

边界：原书对「默认按一次性」用的是 "Perhaps you may want to"，是柔性建议；对加模式要小心用的是 "Care should be taken"。这里收紧成流程门槛，是为了让入库有可判定的动作，不等于原书禁止新增模式。全站性的基础件本来就不在这个判断之内。
