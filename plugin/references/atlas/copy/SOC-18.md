---
id: SOC-18
type: rule
stance: constraint
title: 关注与取关的提醒要留体面
summary: 关系变化的通知不能让人当众难堪
domain: copy
scope: [web]
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.452 / One of Us, One of Us"
    relation: quote
    note: 提醒关注与取关时双方都要留余地
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

系统提醒关注与取关时，对双方都要留余地，不能制造尴尬或社交失误。

## 为什么

原书把这条放在关系框架的要求里：系统在中间调停，就不该因为一条通知让任何一方难堪——这也和它同一章里「解除关系要给人留面子」的要求一致。

## 体征

取关后对方收到「某某取消关注了你」的推送；或者关注动作被公开广播到动态里，让被关注者当众被审视。

## 修复

取关默认静默，只在关注者列表里自然消失；关注通知只发给被关注者、只写「某某关注了你」，不带「已回关」这类暗示；批量取关不广播。

## 正例反例

正例：取关后双方界面都没有提示，列表数字减一。
反例：取关触发一条「她不再关注你了」的消息。

## 证据与边界

> "it must be graceful in how the system alerts both the user and the recipient of the follow or unfollow" —— p.452

边界：书没说要完全静默，只要求 graceful；双向好友解除时，通知里说明关系变化可能比无声消失更不容易误会。这条管措辞与可见性，不管该不该做通知。
