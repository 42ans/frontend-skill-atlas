---
id: FLUENT-30
type: rule
stance: constraint
title: 澄清问题一次只问一个
summary: 一条消息连抛三个问题，用户只答得上第一个
domain: copy
scope: [web]
platform: fluent
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Content engineering / Clarifying questions"
    relation: quote
    note: 需要澄清时一次只提一个问题
    clause: "Content engineering / Design interaction behavior"
    url: "https://fluent2.microsoft.design/content-engineering/design-interaction-behavior/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

需要向用户澄清时，一次只问一个问题。

## 为什么

原文用祈使句把节奏定成 one ... at a time，没有解释原因，也没有说多轮怎么收尾。

## 体征

一条回复里列了五个「请确认」：预算、时间、数量、范围、交付格式；用户只回了第一条，其余四条在下一条消息里被追加成新的问题；对话变成一张问答清单，用户反复往回翻。

## 修复

每轮只留一个待确认点，其余排进后续轮次；确实要一次收多项时，改用带字段的表单，而不是在对话里连问（改用表单是我们的推断，原书未说）。问题写完整，别用「还有其他吗」这种开放式追问。

## 正例反例

正例：「先确认一件事：这批数据要不要包含测试账号？」反例：「请确认预算、周期、数量和交付格式，另外还有其他要求吗？」

## 证据与边界

> "Ask one clarifying question at a time." —— Content engineering / Design interaction behavior

边界：原文只说一次问一个，没规定一轮对话里能不能同时给选项、也没说最多几轮；本条不补。它针对需要澄清的对话场景，不涉及表单校验（校验一次报多个字段错反而是对的，见 FLUENT-10）。开放式追问算不算一个问题，原文未定。
