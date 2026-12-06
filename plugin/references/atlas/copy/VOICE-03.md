---
id: VOICE-03
type: principle
stance: suggestion
title: 先问聊天是否真的更省事
summary: 上聊天之前先算一遍：它比点两下快吗
domain: copy
scope: [web, marketing]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: conversational-design
    loc: "p.82 / Ch.3 The Principles in Practice"
    relation: quote
    note: 对话界面的代价清单的开头一问
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
做对话界面之前先问一句「它是否真的让生活更简单」。聊天会把预期抬高：人和机器在「交谈」，却未必在「合作」，很多场景比直接浏览更别扭。

## 为什么
原书列了对话界面的代价：读不到情境线索、实时理解需要算力、几乎不留歧义空间。用发消息的方式交互，会让人以为机器能像人一样配合。

## 体征
一个三步能选完的套餐被做成一问一答的聊天流，用户要打字描述需求，还要猜助手能听懂什么；同一个任务在网页上两次点击完成，在聊天里要八轮。

## 修复
点击能在三步内完成的任务不要上聊天。真要上，先写出「不打字也能完成」的退路，并把它放在显眼处。

## 正例反例
正例：选座直接给座位图，点一下就好。
反例：「请描述您想坐的位置，例如靠窗、靠走道……」

## 证据与边界
> "Before rushing to chat, consider whether it really will make life easier." —— p.82

边界：这是权衡建议，不是禁令。同一段说窄场景里对话仍可能更好——前提是系统猜得准、语料足够；原书反对的是「因为能聊天所以做聊天」。
