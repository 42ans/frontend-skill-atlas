---
id: GOVUK-03
type: rule
stance: suggestion
title: 一种错，一句话
summary: 「发生错误」对谁都没用，空值和格式错要分开写
domain: copy
scope: [web]
platform: any
context: zh
detect: judgment
source_tier: guideline
evidence:
  - ref: govuk-design-system
    loc: "Error message / Be specific"
    relation: quote
    note: 笼统的错误脱离上下文就读不懂
    clause: "Error message > Be clear and concise > Be specific"
    url: "https://design-system.service.gov.uk/components/error-message/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
错误信息要具体到一种出错状态；「发生错误」「此字段必填」这类万能句不算错误信息。

## 为什么
GOV.UK 说笼统的错误对谁都没用、脱离上下文就读不懂，并点名了「发生错误」「回答这个问题」「选择一个选项」「填写此字段」「此字段为必填」；同一个文本框可能为空、过长、过短、含不允许的字符、格式不对，每种情况都该有自己的说法。

## 体征
所有校验失败都弹「输入有误，请检查后重试」；空值和格式错共用一条；一次提交有三个字段出错，返回三条一模一样的提示。

## 修复
按状态各写一条：空「请输入手机号」；过长「收货地址第一行不能超过 40 个字符」；过短「姓名至少 2 个字符」；含不允许的字符「城市名不能包含 è 和 £」。写不出具体原因的，先改校验逻辑，别写万能提示。

## 正例反例
正例：空值时「请输入手机号」，位数不够时「手机号应为 11 位」。
反例：所有情况都提示「输入有误」。

## 证据与边界
> "General errors are not helpful to everyone. They do not make sense out of context." —— GOV.UK / Error message

边界：这条针对表单校验。网络中断、服务不可用不算「字段错误」，GOV.UK 另有专门页面（说明问题不在用户、并给替代办理途径），别混进字段错误的写法里。
