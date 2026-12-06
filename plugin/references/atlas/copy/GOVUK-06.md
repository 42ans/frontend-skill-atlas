---
id: GOVUK-06
type: rule
stance: constraint
title: 错误信息要平实、正面、直给
summary: 说清发生了什么、怎么改；用平实语言，不用委婉与客套
domain: copy
scope: [web, form]
platform: govuk
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: govuk-design-system
    loc: "Error message / Be clear and concise"
    relation: quote
    note: 必须平实、正面、直给
    clause: "Components → Error message → Be clear and concise"
    url: "https://design-system.service.gov.uk/components/error-message/"
conflicts:
  - VOICE-05（Designing Social Interfaces, p.79）：有实质损失的故障里 VOICE-05 要求真诚道歉，本条要求不靠客套缓和。情境：字段级错误模板 vs 用户可见的故障通知。两侧都记，不裁决。
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

错误信息要平实、正面、直给：说清发生了什么、怎么改，不绕弯子，也不靠客套缓和。

## 为什么

GOV.UK 的理由是：用户此刻要的是修好它，不是被安慰或被告知「请」。「please」暗示还有选择余地，「sorry」对解决问题没有帮助（同页禁词说明）。

## 体征

「抱歉，您的输入有误，请重新填写。」——没说错在哪、没说怎么改，还加了两层客套。

## 修复

删掉「抱歉」「请」，直接说对象与动作：「手机号需要 11 位，请重新输入」→ 再去掉「请」：「手机号需要 11 位数字」。

## 正例反例

正例：手机号需要 11 位数字。
反例：抱歉，您输入的手机号格式不正确，请检查后重新提交。

## 证据与边界

> "The message must be in plain English, use positive language and get to the point" —— GOV.UK / Error message

适用于出错与失败场景。营销页、品牌叙事不在此列——那里的语气由品牌决定，GOV.UK 不代言。
