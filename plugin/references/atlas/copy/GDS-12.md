---
id: GDS-12
type: rule
stance: constraint
title: 别拿流程名当字段名
summary: 字段标签写要填的内容，不写流程名
domain: copy
scope: [web]
platform: any
context: zh
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: gds-style-guide
    loc: "A–Z / S / sign in or log in"
    relation: quote
    note: 不用 login 当名词，要说用户实际要输入什么
    clause: "A–Z of GOV.UK style / S / sign in or log in"
    url: "https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style#sign-in-or-log-in"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
字段标签不要用流程名当名词（「登录」），直接说用户要填什么：用户名、密码、证件号。

## 为什么
规范在 sign in or log in 条下要求：不要把 login 当名词用，要说用户实际需要输入的东西（例如用户名、密码、National Insurance number）。流程名回答不了「这一栏填什么」。

## 体征
表单里一栏标签写「登录」，输入框却只收手机号；或按钮写「登录」，字段写「账号信息」。同一屏里按钮和字段共用同一个词，用户分不清哪句是说动作、哪句是说内容。

## 修复
把字段标签换成用户要输入的对象：「用户名」「密码」「国家保险号」；按钮写动作（「登录」），字段写内容，两者不共用同一个词。多段式登录把每一步的输入对象写进标签，而不是重复「登录」。

## 正例反例
正例：字段「密码」＋按钮「登录」。
反例：字段「登录」＋按钮「提交」。

## 证据与边界
> "Do not use login as a noun - say what the user actually needs to enter" —— A–Z 词条：sign in or log in / p.14

边界：原文针对英文 login（名词）与 log in（动词）的词形混用；中文没有这个词形变化，但「登录」当字段名同样犯「用流程名代替内容」的错。这条只管字段与按钮的分工，不管按钮动词怎么选。
