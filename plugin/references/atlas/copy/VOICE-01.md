---
id: VOICE-01
type: principle
stance: suggestion
title: 表面像对话，不等于对话式
summary: 会聊天只证明它能发消息，不证明它更好用
domain: copy
scope: [web, marketing]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: conversational-design
    loc: "p.9 / Ch.1 The Human Interface"
    relation: quote
    note: 开篇区分对话的外观与对话性
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
一个界面在表面上像对话——能打字、会回嘴、语气像人——并不等于它在实践中具备对话性。对话式的最低判据不是对话的外观，而是它是否让人更容易达成目标。

## 为什么
原书说，对「对话式界面」的字面理解正在造出难用的系统；能和机器人互发消息，不必然让人更容易抵达目标，「我们得走得更深」。

## 体征
页面上有一个聊天入口，点进去仍要填五个字段、再点三层菜单；或者助手回了一句「好的！」然后把人丢回上一页。对话的壳在，路径没变短。

## 修复
把聊天入口后面的路径按目标节点数一遍：能一句话完成的，不要再让用户选三层。做不到的对话，把入口收起来，不要先摆一个输入框。

## 正例反例
正例：搜不到航班时直接给「改日期 / 改机场」两个按钮。
反例：聊天框回「抱歉，我没听懂，能再说一次吗？」

## 证据与边界
> "an interface that seems conversational on the surface may not be conversational in practice" —— p.9

边界：这是该书开篇的立论，针对 2018 年前后的「对话式界面」热潮；它没说界面必须像对话，只说像对话不等于好。纯语音场景同样适用，而且门槛更难过。
