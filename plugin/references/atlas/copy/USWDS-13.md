---
id: USWDS-13
type: rule
stance: constraint
title: 问「曾用名」，不问「婚前姓」
summary: 改姓的不只是女性，用词不能预设
domain: copy
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: uswds
    loc: "Create a user profile > Name > What not to do"
    relation: quote
    note: 「婚前姓」预设了改姓者的性别
    clause: "Create a user profile > Name > What not to do > Do not ask for maiden name"
    url: "https://designsystem.digital.gov/patterns/create-a-user-profile/name/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
需要旧姓名时，字段叫「曾用名」，不要叫「婚前姓」。

## 为什么
USWDS 的理由是：改姓的不只有女性。用「婚前姓」这个词，等于假设申请人一定是女性、且改姓只发生在婚姻里；男性申请人无处可填，改过姓但没结婚的人也被排除在外。

## 体征
婚姻登记、改名申请里写「Maiden name」，男性申请人只能留空或乱填；变性或通过法院改名的人，看到这个词会不知道自己的旧名该不该写。

## 修复
标签改成「曾用名（previous name）」或「曾用姓氏」；说明写「如你改过姓名，请填写此前使用的姓名」；设为非必填，或者明确写「没有则跳过」。

## 正例反例
正例：标签「曾用名」，说明「如你改过姓名」。
反例：标签「Maiden name」，必填。

## 证据与边界
> "Do not ask for maiden name. Women are not the only ones who change their names." —— USWDS / Name

边界：这条管的是字段措辞，不管业务是否真的需要旧名——如果身份核验需要，仍然可以问，只是用中性的词。中文语境里「曾用名」本身就是登记用语的常见说法，直接对应。
