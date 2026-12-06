---
id: SOC-22
type: principle
stance: suggestion
title: 推送数量压到最低
summary: 只推送冲我来的事件，其余进站内
domain: component
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.517 / Ch.15 Good Cop, Bad Cop"
    relation: quote
    note: 推送要少，能拉回但不烦人
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

推送通知的数量要压到最低限度：能拉回用户，但不该惹人烦。

## 为什么

原书在移动端社区这一段用的是 consider，和同一段其他「把功能精简到本质」的建议并列。它没有展开因果，方向明确：少而准，别拿打扰换回访。

## 体征

每个回复都推一条，一天下来十几条，用户第一件事是去系统设置里关掉通知权限；或者活动公告和回复混在同一条通道里推。

## 修复

按事件分级：只有「直接对我」的事件（回复我、提到我、私信）才推送；同类事件在时间窗内合并成一条汇总；其余进站内通知中心，按天聚合。

## 正例反例

正例：一天只在有直接回复时推一条汇总，点开进通知中心看明细。
反例：关注的每个人发帖都推一条，活动公告也走同一条通道。

## 证据与边界

> "consider a minimal number of push notifications that will draw in but not annoy your users" —— p.517

边界：书说的是尽可能少，不是零——「draw in」也是目的之一。运营型社区的公告推送可以另开一条通道，但同样要能关。这条不覆盖邮件通知的频次。
