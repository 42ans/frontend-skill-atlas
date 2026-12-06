---
id: FDP-15
type: rule
stance: constraint
title: 登录标签写清接受哪些账号
summary: 用户名和邮箱都行，标签就得两个都写
domain: copy
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.204 / Form Design Patterns"
    relation: quote
    note: 标签写 Username or email address，别让用户猜
review: unreviewed
modality_check: 原文用 should（应当这样写标签），不是 must；本库记为约束，指「同时接受两种账号形式时，标签不得只写一种」，边界里已写明只接受一种时不要写成「或」。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
登录表单的账号字段如果同时接受用户名和邮箱，标签就要写成「用户名或邮箱地址」这种明确形式，不要让用户猜该填哪个。

## 为什么
书把这条写成了同一套规则的应用：标签应当写成「Username or email address」——不要让用户去猜（p.204）。用户猜错的代价不是多打几个字，而是「我的账号是不是登不了」这种怀疑。

## 体征
标签只写「用户名」，但邮箱也能登；用户先试邮箱失败（或不敢试）、去找「用邮箱登录」的入口；注册时用邮箱、登录时被要求用户名。

## 修复
标签直接列出接受的两种形式；配合输入框的 `autocomplete="username"` 与说明文字；不要把「也可以用邮箱」藏进帮助页。

## 正例反例
正例：「用户名或邮箱地址」+ 下方一句「两者都可以」。
反例：标签「用户名」，实际邮箱也能过。

## 证据与边界
> "the label should be “Username or email address” — don’t make users guess." —— p.204

边界：只接受一种账号形式时，标签写那一种就够——别为了「显得灵活」写成「用户名或邮箱」，实际却只认一个。
