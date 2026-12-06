---
id: SOC-17
type: rule
stance: constraint
title: 规则页要好找、写得死清
summary: 成文规则是社区界面的基础件
domain: copy
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.513 / Ch.15 Good Cop, Bad Cop"
    relation: quote
    note: 规则要易找且表述清楚
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

社区界面里必须有一份好找、表述明确的成文规则——原书把它列为社区界面的基础构件之一。

## 为什么

原书称它是 key building block：规则先写清，后面的删除与封禁才有落点，判罚要能对回规则条目（p.370）。

## 体征

规则只在注册页的条款勾选框里出现过一次；或者三十条混在一页长文里，没有一条能对上具体行为，版主说「违规」时没人知道指的是哪句。

## 修复

页脚固定「社区规则」入口；内容按「可以做什么 / 不可以做什么 / 违规怎么处理」三分；每条给短标题和一个具体例子，删帖通知直接引标题。

## 正例反例

正例：举报表单的类别与规则页章节同名，删帖通知里写「规则 · 人身攻击」。
反例：规则藏在服务条款某一节里，全文两千字，没有小标题。

## 证据与边界

> "a published set of guidelines that is easy to find and crystal-clear" —— p.513

边界：书没有规定条数与篇幅，也没说规则该多严；这条只管「可见、可引用」。服务条款与社区规则是两份东西——把规则塞进 ToS，等于没有规则页。
