---
id: VOICE-15
type: rule
stance: constraint
title: 别把用户的东西叫「我的」
summary: 「我的 X」不是赋权，是替用户贴标签
domain: copy
scope: [web]
platform: any
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: conversational-design
    loc: "p.109 / Ch.4 The Power of Personality"
    relation: adaptation
    note: My Computer 一脉命名的后果
adaptation_note: "原书举的是英文 My X 的例子，批评的动作是「替用户宣称所有权」；中文「我的」同样是所有格但常被当导航惯例。本条按原书的理由判、不看惯例——是理由迁移，不是同语言事实。"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
界面不把用户的东西挂上「我的」：「我的电脑」「我的音乐」这类命名没有强化所有权与能动性，反而显得冒昧、疏离。

## 为什么
原书说这像用户自己打印了标签贴在各种物件上——我的午餐、我的桌子、我的订书机——并把 iTunes 导航里「My Music」与「For You」并列的例子点名为让人困惑。

## 体征
导航写「我的账户 / 我的订单 / 我的收藏」；同一屏里「我的 X」和「为你推荐」并排；标题里「我的」出现三次以上。

## 修复
去掉所有格：把「我的订单」改成「订单」，用页面标题和位置说明这是谁的；必须区分时才写「你的订单」。一次清理成一套，不要页与页之间不统一。

## 正例反例
正例：订单 / 收藏 / 账户
反例：我的订单 / 我的收藏 / 我的账户

## 证据与边界
> "Instead of reinforcing a sense of ownership and agency, this feels presumptuous and alienating." —— p.109

边界：原书举的是英文 My X 的例子，批评的动作是「替用户宣称所有权」；中文里「我的」同样是第一人称所有格，但常被当成导航惯例——本条按原书的理由判，不看惯例。原书没有区分「系统给的对象」与「用户自己创建的对象」，这个区分需要另找依据。
