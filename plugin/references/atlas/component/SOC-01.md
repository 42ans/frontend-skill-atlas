---
id: SOC-01
type: rule
stance: constraint
title: 注册墙推到最后一刻
summary: 只在要保存或要归属时才要求注册
domain: component
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.89 / Ch.3 You're Invited!"
    relation: quote
    note: 注册应发生在探索流程的最后一刻
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

只有在用户接下来要做的事必须被保存或归属时才要求注册，例如要保存刚做好的作品；注册发生在探索流程的最后一刻，而不是进门时。

## 为什么

原书在这一条只规定了时机，没有展开因果；同页的配套要求是每一项要填的信息都说明它给用户带来什么好处（p.89），p.88 则要求先自问「注册是否真的必要」——先在门口收起信息，这两条都做不到。

## 体征

游客点开帖子先被整页注册墙挡住，标题和回复都看不到；或者读完整帖、点「回复」才弹注册，填完却被送到首页，刚写的草稿没了。

## 修复

把注册触发点挂到需要保存或署名的动作上（回复、收藏、发新帖）；拦截时说清「注册后这条回复会以你的名字发布」；注册完成回跳原帖，并把草稿放回输入框。

## 正例反例

正例：游客能读完帖子与全部回复，点「回复」才要求注册，注册后光标已落在保留着原文的草稿框里。
反例：打开论坛先要注册才能看帖；或者注册成功后跳回首页，得自己重新找刚才那条帖。

## 证据与边界

> "Require registration at the last possible moment in the users’ process of exploring the site" —— p.89

边界：书没有说任何情况下都不能早注册。p.88 的 Use when 里，涉及隐私、支付、或发言需要归属时仍要先收最少信息；付费与邀请制社区另有门槛逻辑，这条不适用。
