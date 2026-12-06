---
id: FLUENT-29
type: rule
stance: constraint
title: 用描述可观察行为的机器动词
summary: 说系统做了什么，别给它安人的内心活动
domain: copy
scope: [web]
platform: fluent
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Content engineering / Non-anthropomorphic"
    relation: quote
    note: 行为描述要用适合机器的动词，且描述可观察的动作
    clause: "Content engineering / Non-anthropomorphic"
    url: "https://fluent2.microsoft.design/content-engineering/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

描述 AI 的行为时，要用适合机器的动词，并且动词描述的是可被观察的行为。

## 为什么

原文把两个条件写在一起：machine-appropriate verbs，以及 describe observable behavior。它没有给动词表，也没说不许用「我」。

## 体征

「我理解你的感受」「我帮你想想」「我觉得这样更好」——每句都在暗示系统有内心活动；同一段里既说系统「想要」帮忙，又给不出它实际做了什么；出错时写「我搞砸了」，用户不知道哪一步失败。

## 修复

把心理动词换成可观察动作：「已读取」「正在检索」「将按 X 处理」「没有找到」。每句都能回答「系统实际做了什么」；说不出来的句子删掉。

## 正例反例

正例：「已读取 3 份附件，正在比对版本。」反例：「我懂你的意思，我来帮你理一理。」

## 证据与边界

> "Use machine-appropriate verbs that describe observable behavior." —— Content engineering / Non-anthropomorphic

边界：原文要求动词可观察，但没有给人格化程度的上限——用「我」自称不在它的射程里（它管的是动词，不是人称）。评价性夸赞是另一条，见 FLUENT-28；界面像不像同辈另见 VOICE-04。中文里「帮您」这类敬语不算心理动词，本条不据此判违规。
