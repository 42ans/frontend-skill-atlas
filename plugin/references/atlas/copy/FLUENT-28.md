---
id: FLUENT-28
type: rule
stance: constraint
title: 别夸用户的问题好
summary: Great question 这类评价性语言，AI 界面不用
domain: copy
scope: [web]
platform: fluent
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Content engineering / Evaluative language"
    relation: quote
    note: 写作要求里明确排除评价性语言
    clause: "Content engineering / Evaluative language"
    url: "https://fluent2.microsoft.design/content-engineering/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

界面里的 AI 文案不要使用评价性语言，例如 Great question、Awesome job 这类夸赞。

## 为什么

原文用 Never 把这类话排除掉，语气是规则而非偏好；它没有展开原因，也没有给出完整的词表——例句只列了两条。

## 体征

每次回答前先夸一句问题提得好；用户只是点了个按钮，回复里也出现 Awesome job；一连串对话的开头都是同一种夸奖，句子被复制粘贴；把夸奖删掉后信息一条不少。

## 修复

删掉开场那句评价，直接给答案；需要过渡就用一句事实性说明（正在查什么、用了哪份数据）。把 Great question、Awesome job 这类短语加进文案检查的词表。

## 正例反例

正例：「已按 8 月的账单重算，差额 −42 元。」反例：「好问题！这个我来帮你看看——已按 8 月的账单重算。」

## 证据与边界

> "Never use evaluative language" —— Content engineering / Evaluative language

边界：原文只点名了评价性语言这一类，没有给完整词表，也没说清「做得不错」这类对结果的陈述算不算——本条只按它举的例子收。它针对的是面向用户的 AI 文案，不涉及营销页或帮助文档的人称与语气；道歉的用法见同页另一条，人设与语气另见 VOICE-04。
