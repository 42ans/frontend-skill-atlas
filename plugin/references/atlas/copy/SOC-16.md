---
id: SOC-16
type: rule
stance: constraint
title: 举报回执不许诺具体动作
summary: 只说收到，不说「我们会删掉」
domain: copy
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.526 / Ch.15 Good Cop, Bad Cop"
    relation: quote
    note: 成功提示不承诺任何具体处置
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

举报提交后的成功提示不能许诺会采取某一具体措施。

## 为什么

原书要的是让举报者在等待期间知道事情会被处理、但不被承诺结果，然后把他干净地送回原来的上下文；处理结果另说。先承诺动作，等于给自己挖坑，也让用户拿承诺来质问。

## 体征

回执写「我们会尽快删除该内容」或「违规者已被处理」；实际只是转人工，用户第二天回来看内容还在，于是不再举报。

## 修复

回执只说三件事：已收到、会交给谁看、会不会再联系；同时把被举报内容从举报者视野里隐藏（待处理期间）。处理结果另发一条通知。

## 正例反例

正例：「已收到你的举报，版务会尽快查看，处理结果会另行通知。」
反例：「我们已删除该违规内容，感谢你的监督。」

## 证据与边界

> "Submission of the form should generate a success message that does not promise any specific action" —— p.526

边界：书说的是「成功提示」这一刻；处理完成后的通知应当说清实际做了什么。若平台确有服务时限，写「几个工作日内回复」承诺的是时限，不是处置结果。
