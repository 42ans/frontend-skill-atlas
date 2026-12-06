---
id: FDP-03
type: rule
stance: constraint
title: 行内错误信息放在字段上方
summary: 错误紧贴字段，且在用户往下的视线之前
domain: component
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.58 / Form Design Patterns"
    relation: quote
    note: 错误消息放在字段正上方
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
字段级（行内）错误信息要放在该字段的**上方**，紧贴字段，而不是塞在字段下方或甩到表单顶部。

## 为什么
书的要求很具体：把相关的错误信息放在字段正上方（p.58）。用户出错后的动作是回看这个字段——把错误放在输入方向之前，视线先撞见错误、再落到输入框，一次就能改；放到下方，用户要跨过整个输入框才发现，或者干脆只看到顶部摘要。

## 体征
错误提示挤在输入框下方与下一个字段之间，视觉上像属于下一个字段；表单顶部有摘要，但每个字段本身没有任何标记。

## 修复
每条字段错误紧贴字段上方输出，并与该字段通过 `aria-describedby` 关联；同时保留顶部摘要作为总览（`FLUENT-10`），两者是分工不是替代。

## 正例反例
正例：字段上方一行「密码至少 8 位」，输入框边框同时变红。
反例：错误只在表单顶部出现一次，用户要自己对照是哪个字段。

## 证据与边界
> "We need to put the relevant error message just above the field." —— p.58

边界：「上方」是相对**字段组**的位置，不是整页顶部——整页摘要里那条（`IDP-18`）服务于「一次看全」，两条都要。
