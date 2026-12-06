---
id: SOC-14
type: rule
stance: constraint
title: 删帖要给理由
summary: 移除必须说明原因并对回成文规则
domain: copy
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.370 / Ch.10 Comments"
    relation: quote
    note: 删评论要说明原因且符合站规
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

移除评论时必须说明原因，并确认这个处理落在站规范围之内。

## 为什么

原书把删帖理由和成文规则绑在一起：理由要能对回已公布的规则。同页紧挨着还有一条——不能只因为不同意某个观点就删，可见它要防的正是「处置变成个人好恶」。

## 体征

帖子无声消失，作者只看到内容不见；或者通知只写「违反社区规定」，不说是哪一条，也不给申诉去处。

## 修复

删除时给作者一条通知：引被违反的规则条目，加一句具体说明，加申诉入口；公开侧保留「该内容已被移除」的位置，不要留空洞。

## 正例反例

正例：「你的回复因『人身攻击』被移除（规则 3）。有异议可回复本条通知。」
反例：刷新后回复没了，没有任何提示。

## 证据与边界

> "When comments are removed, be clear about the reason and make sure it falls within the guidelines for the site" —— p.370

边界：书这条写在「评论」语境。垃圾广告与违法内容可以不写详细理由（免得教对方绕过），但仍应给处置通知。理由必须对得回已公布的规则——规则本身没写清时，先修规则页，别拿理由去补。
