---
id: SOC-13
type: rule
stance: constraint
title: 建群说清是「被邀请」还是「已被加入」
summary: 拉人建群的文案要二选一，不能混
domain: copy
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.493 / One of Us, One of Us"
    relation: quote
    note: 通知要讲清是受邀还是已被加进群
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

一个人拉人建群时，界面要讲清这些人是被邀请，还是已经被直接加进群。

## 为什么

原书把这条和「自动把每个人连成网状、并通知所有人已入群」并列：加入若是自动的，通知就得承认这一点，否则收件人会以为这只是一封邀请。

## 体征

通知写「张三邀请你加入〈装修交流〉」，点开却已经在群里、已经开始收消息；或者反过来写着「你已加入」，实际还要点同意。

## 修复

通知按实际状态二选一：「张三邀请你加入 X」配接受与拒绝；或「你已被张三加入 X」配退出链接。两种状态不共用一套文案，也不共用同一个按钮。

## 正例反例

正例：邀请式通知有「接受」「拒绝」两个按钮，未点之前群不在列表里。
反例：文案写「邀请」，但成员列表里已有人，群消息也开始推。

## 证据与边界

> "alert users that they either are invited or are automatically in the group" —— p.493

边界：书没有规定哪种方式更好，只要求说清。公开群可以自由加入，这套措辞只管「别人把你拉进来」的场景，不管主动加入。
