---
id: UNDO-13
type: technique
stance: suggestion
title: 不可逆的发送留几秒反悔窗口
summary: 点发送后别立刻真发，留个口子
domain: component
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: about-face-4
    loc: "p.405 / Ch.15 Preventing Errors and Informing Decisions"
    relation: quote
    note: Gmail 延迟几秒才真正发出，给反悔留时间
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
对真正不可逆的发送（邮件、通知、对外发布），可以在点下之后延迟几秒才真正执行，把这几秒做成可撤销的窗口。

## 为什么
AF4 说邮件一旦发出就没法撤销，Gmail 的办法是点击发送后不马上发，而是等几秒——原书把这个做法叫「临时撤销不可撤销之事」，说它相当聪明。它没有真的让动作可逆，只是把不可逆的那一刻推迟，窗口里反悔是免费的。

## 体征
点「发送」直接跳回列表，没有「已发送 · 撤销」的提示；等收件人收到，才发现称呼写错、附件漏了，只能再补一封。

## 修复
发送拆成「入队 + 倒计时」：先显示「正在发送… 5 秒内可撤销」，倒计时结束才真正投递；撤销就把任务从队列摘掉并回到编辑态（应用值，非原书，原书只说 "a few seconds"）。同一手法可用于对外发布与群发通知。

## 正例反例
正例：点发送后顶部出现「已排入发送 · 撤销」，几秒后变成「已发送」。
反例：点发送即投递，只能再发一封「更正」。

## 证据与边界
> "Gmail gives you a short amount of time to halt an e-mail by not actually sending it for a few seconds" —— p.405

边界：原书只说 "a few seconds"，没给秒数，界面上写 5 秒是应用值。这不是真的撤销，只是把不可逆动作推迟，因此只适用于「延迟不改变语义」的发送；聊天消息与实时协作的同步不适用，延迟会破坏实时感。窗口长度要与后台队列的可靠性匹配，否则撤销只是把消息藏起来。
