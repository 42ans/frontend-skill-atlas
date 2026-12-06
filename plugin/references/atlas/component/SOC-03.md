---
id: SOC-03
type: rule
stance: constraint
title: 署名回显只给名字和头像
summary: 发言身份回显只放展示名与头像
domain: component
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.169 / Ch.4 Where's the Rest of Me?"
    relation: quote
    note: 身份回显只显示展示名与头像
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

在发布框旁回显「你将以此身份发言」时，只显示展示名与头像；年龄、性别、地点留在公开资料页，不回显。

## 为什么

原书把这块的作用定为把当前的公开身份反射给本人，让他知道别人会看到怎样的署名；接着补了一句：没有必要把年龄、性别、地点或情境身份回显给本人，那些留给公开视图。

## 体征

回帖框旁写着「张三 · 28 岁 · 上海」，而帖子实际只带名字和头像；或者用户以为这些会随帖一起公开，于是不敢发帖。

## 修复

把回显块收成头像加展示名两项，旁边给「查看公开资料」链接；需要换身份发文时，在同一处给身份切换入口。

## 正例反例

正例：回帖框左上角只有头像和昵称，点昵称进公开资料页。
反例：「您将以 张三（28 岁，上海）的身份发言」。

## 证据与边界

> "Limit the identity information to the display name and display image" —— p.169

边界：匿名与多身份场景下，书另给了「以另一个身份发帖」的入口（p.170），回显仍只给当前身份的名字与头像。实名认证标记算不算身份信息，原书没有讨论。
