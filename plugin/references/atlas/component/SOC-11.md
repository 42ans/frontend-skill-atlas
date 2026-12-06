---
id: SOC-11
type: principle
stance: suggestion
title: 新用户先看匿名化的活动样例
summary: 空网络的新人看到的是抹掉身份的动态
domain: component
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.212 / Ch.5 Here We Are Now"
    relation: quote
    note: 可给新人看近期活动样例，需匿名化
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

新用户还没有人际网络时，可以给他看近期活动的样例，但对其中的人物身份要做匿名化处理。

## 为什么

原书给的理由是这既让人看到「这里有人」，也顺带示范了他可以参与哪些活动；同一段还要求匿名化，以保护被展示者的隐私。

## 体征

空首页只有一句「关注一些人，这里就会有内容」；或者反过来，把真名真头像的近期动态直接摊给陌生人看。

## 修复

无关注的新用户登录后，展示最近若干条活动（发帖、回复、被采纳），作者显示为「一位成员」或打码头像，并给一个「去逛逛」入口进公开内容。

## 正例反例

正例：首屏是「一位成员 12 分钟前在〈如何给旧家具上漆〉下回复」，头像灰化，点进去是公开帖。
反例：首屏一片空白，只有「暂无动态，去关注好友吧」。

## 证据与边界

> "For new users it might still be worthwhile to show them examples of recent activities" —— p.212

边界：书用的是「might still be worthwhile」——值得考虑，不是必做，且明确要匿名化。封闭社区把成员动态展示给陌生人本身就可能不合适，这条在私密社区里不成立。
