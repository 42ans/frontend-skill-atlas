---
id: SOC-15
type: rule
stance: constraint
title: 举报入口的措辞全站统一
summary: 同一个动作只用同一个名字
domain: copy
scope: [web]
platform: web
severity: P2
detect: scanner
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.525 / Ch.15 Good Cop, Bad Cop"
    relation: quote
    note: 举报链接的标签用词要一致
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

举报链接的用词要全站一致，不要一处写「举报」、一处写「Flag」、一处写「反馈」。

## 为什么

原书把用词当作可识别性的一部分：同一个动作在不同页面换了三个名字，用户每次都得重新判断这是不是同一件事。

## 体征

帖子页写「举报滥用」，回复菜单写「标记」，私信里写「反馈问题」——三处指向同一个表单，用户却以为走了三个流程。

## 修复

选一个词（例如「举报」）写进文案表，全站只用它；图标配文字时，文字也用同一个词；帮助页与通知邮件提到它时沿用同一个词。

## 正例反例

正例：帖、回复、私信三处菜单项都叫「举报」。
反例：帖子上是「Report Abuse」，评论里是「Flag」，帮助页叫「投诉」。

## 证据与边界

> "Use consistent terminology for labeling the report link" —— p.525

边界：书只要求一致，没有规定用哪个词；用哪个由社区语气决定，但必须从入口到回执一直是同一个。这条只管举报这一个动作，不要求其他按钮也同名。
