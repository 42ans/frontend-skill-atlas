---
id: FLUENT-39
type: rule
stance: constraint
title: 开关标签不要写成问句
summary: 问句把开关变成待回答的问题，开关只需一个标签
domain: component
scope: [web]
platform: fluent
severity: P2
detect: scanner
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Switch / Labels"
    relation: quote
    note: 开关标签不得写成问句
    clause: "Switch / Labels"
    url: "https://fluent2.microsoft.design/components/web/react/core/switch/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

开关的标签不要写成问句。

## 为什么

原文用 Never 把问句直接排除，语气是规则；同一段还要求句首大写、句末不加标点，但没有解释为什么问句不行。

## 体征

标签写「要接收推送通知吗？」；开关旁是一个问句，「开」到底算回答「是」还是「否」说不清；同一屏里按钮是陈述句、开关是问句，两种语法并排；中文界面里标签末尾跟着问号。

## 修复

改成名词短语或陈述式动作（「推送通知」），把是与否交给开关状态本身；句末不留问号。英文界面同一段还要求 sentence case 与不加句末标点，一并遵守。

## 正例反例

正例：标签「自动更新」。反例：标签「要自动更新吗？」后面跟一个开关。

## 证据与边界

> "Never make a switch label a question." —— Switch / Labels

边界：本条只管开关标签——对话框标题、确认流程用问句是另一回事，那些确实在请求决策。原文同段的 sentence case 与「不加句末标点」属英文写法规则，与 GOVUK-02 那类大小写条目同源，本条不重复收。中文没有句首大写问题，只取「不做成问句」这一半。
