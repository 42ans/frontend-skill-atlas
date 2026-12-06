---
id: VOICE-17
type: check
stance: constraint
title: 评分卡按 50 字符、少于四行扣分
summary: 简洁的可验收线：英文不超 50 字符宽、不超三行
domain: copy
scope: [web]
platform: any
severity: P2
detect: judgment
source_tier: book
conflicts: [VOICE-16]
evidence:
  - ref: strategic-writing-for-ux
    loc: "p.136 / Ch.6 Measuring UX Content Effectiveness"
    relation: quote
    note: 评分卡里简洁一项的阈值
context: en
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
按该书的评分卡，英文的简洁合格线是：文字不超过 50 字符宽、少于四行（即三行以内）；同一项里按钮不超过三个词。

## 为什么
原书说这条不是凭空定的：在她自己的经验里、以及她读到的专有研究（proprietary research）里，测出来表现好的文本就是三行以内、不超 50 字符宽——因为不论大屏小屏，短消息都更好扫。

## 体征
评审时一条提示占四行、一行 60 字符，被判不合格，却没人知道该压到多少；同一份文档里三处描述长度各不相同。

## 修复
验收时按 50 字符宽、三行以内量一遍：超出就压，压不下的拆成两条消息，不要靠缩小字号过关。

## 正例反例
正例：三行、每行 45 字符以内的确认提示。
反例：一段 90 字符宽的五行说明。

## 证据与边界
> "three or fewer lines long and no more than 50 characters wide" —— p.136
> "Buttons have three or fewer words; text is less than 50 characters wide, less than four lines long" —— p.136

边界：这是评分卡的验收阈值，服务于「给已有文案打分」，比 p.72 的写作指导（约 40 字符）宽。两处数不同源于用途不同：一个在写的时候收着写，一个在评的时候量合格线。原书自己也说这些限值「难达到，但值得」。
