---
id: VOICE-02
type: principle
stance: suggestion
title: 分界在能否回应情境
summary: 文件对谁都一样，对话要看此时此人的处境
domain: copy
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: conversational-design
    loc: "p.39 / Ch.2 Principles of Conversational Design"
    relation: quote
    note: 把回应情境定为文档与对话的分界
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
文档与对话的分界线是「能否回应情境」：能对具体处境作出恰当回应，才像对话伙伴；对所有人说同一句话的系统不是。

## 为什么
原书拿安全提问举例：把「祖母是否健在」「是否有过一段恋情」塞进注册流程，是把文件逻辑当对话。系统越能恰当回应、越少造成伤害，才越像好的对话伙伴。

## 体征
注册页问「您母亲的娘家姓」；错误页对所有失败情形都说「出错了」；用户在第 3 步改了条件，第 4 步的报价仍按旧条件算。

## 修复
为每个可见状态写一句「它比通用版多知道什么」：把「出错了」换成带具体原因的句子；把不同入口进来的人分流到不同措辞。

## 正例反例
正例：「这张卡今天已被拒两次，请联系发卡行。」
反例：「操作失败，请稍后再试。」

## 证据与边界
> "The ability to respond to context is the fundamental difference between documents and conversation." —— p.39

边界：原书给的是方向而不是上限。它在 p.82 另提醒：机器能读到的情境有限，追问过多会掉进「creepy」——回应情境不等于多问问题。
