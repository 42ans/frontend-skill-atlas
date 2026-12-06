---
id: SOC-19
type: rule
stance: constraint
title: 过滤他，但别让他知道
summary: 被过滤者仍看得到自己的内容
domain: component
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.489 / One of Us, One of Us"
    relation: quote
    note: 被过滤者仍能在原地看到自己的发言
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

过滤某人时，仍让他自己看到自己发的内容，只是别人看不到——这样他不会察觉后另开账号。

## 为什么

原书给的理由很直接：让人以为自己在正常发言，是为了防止他注册新号重来。这是「不惊动」的过滤，和拉黑是两套动作。

## 体征

被过滤者的帖子在自己页面上正常显示，退出登录或用别的账号看就消失；或者相反，他自己看到「你的内容已对部分成员隐藏」，于是换个号回来。

## 修复

过滤在读取侧生效：过滤者看不到，被过滤者照常看到自己的帖子，且收不到任何「被过滤」提示；给过滤者一条「查看被过滤内容」的路径，方便他自己回看与调整。

## 正例反例

正例：过滤列表里的人照样发帖、照样看到自己的帖子，只是不在我的时间线里。
反例：过滤生效后给对方发一条「你的内容不会再被所有人看到」。

## 证据与边界

> "Allow the “bozo” to still see his message in context even when others won’t see it" —— p.489

边界：书给的理由是防重开账号，所以这条与「举报—审核」是两套机制：明显违规仍要走删除与通知，不能拿隐形过滤代替处置。在需要申诉的场景里，让当事人完全不知情并不合适。
