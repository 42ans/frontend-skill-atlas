---
id: GOVUK-07
type: tell
stance: constraint
title: 错误文案的禁词
summary: 禁用行话、客套词、指责词与幽默口语
domain: copy
scope: [web, form]
platform: govuk
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: govuk-design-system
    loc: "Error message / Do not use"
    relation: quote
    note: 明确列出的禁词与禁类
    clause: "Components → Error message → Do not use"
    url: "https://design-system.service.gov.uk/components/error-message/"
conflicts:
  - VOICE-05（Designing Social Interfaces, p.79）：本条禁 `sorry`，VOICE-05 在数据丢失这类故障里要求道歉。情境：字段级错误模板 vs 用户可见的故障通知。两侧都记，不裁决。
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

错误文案里不用技术行话（`form post error`、`error 0x0000000643`），不用 `please`、`sorry`、`valid`/`invalid`，不用 `forbidden`/`illegal`/`you forgot` 这类指责词，也不用幽默口语（如 `oops`）。

## 为什么

GOV.UK 逐条给了理由：`please` 暗示是一种选择；`sorry` 对解决问题没有帮助；`valid`/`invalid` 没有增加任何信息；幽默在出错时会被读成轻慢。

## 体征

「Oops！出错了，请检查您的输入是否 valid。」——一句里踩了幽默、客套、术语三个坑。

## 修复

按「对象 + 需要什么」重写：说清哪个字段、需要什么、怎么改；删掉所有客套与评价性形容词。

## 正例反例

正例：邮箱地址需要包含 @。
反例：Sorry，您输入的邮箱似乎 invalid，请重新填写。

## 证据与边界

> "technical jargon like ‘form post error’, ‘unspecified error’ and ‘error 0x0000000643’" —— GOV.UK / Error message
> "humourous, informal language like ‘oops’" —— GOV.UK / Error message

英文禁词表不能直接照搬到中文：中文对应的是「抱歉」「请」「无效」「非法」「您忘了」以及「哎呀」这类语气词。按语义对应，不按字面。
