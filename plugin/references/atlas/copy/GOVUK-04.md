---
id: GOVUK-04
type: rule
stance: suggestion
title: 别把内部术语甩给用户
summary: 「401 Unauthorized」要翻成「登录已过期」
domain: copy
scope: [web]
platform: any
context: zh
detect: scanner
source_tier: guideline
evidence:
  - ref: govuk-design-system
    loc: "Error message / Be clear and concise"
    relation: quote
    note: 技术行话与错误码被列为错误文案禁用语
    clause: "Error message > Be clear and concise"
    url: "https://design-system.service.gov.uk/components/error-message/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
面向用户的文案里不出现内部术语、错误码、系统状态名；把内部的说法翻成用户视角的、他能做的事。

## 为什么
GOV.UK 把技术行话和错误码（表单提交错误、未指明错误、十六进制错误号）列为错误信息里不该出现的东西，同时点名 forbidden、illegal、you forgot、prohibited 这类带指责味的词、以及 please、sorry、valid、invalid 都不该用——「无效」什么也没告诉用户。

## 体征
「表单提交异常（ERR_403）」「非法参数」「请求被禁止」「validation failed」，或者把英文报错直接抛出来：「Unauthorized」。

## 修复
把内部词翻成用户视角：「登录已过期，请重新登录」而不是「401 Unauthorized」；错误码只放进给客服或日志的角落，不进主文案；删掉「非法」「禁止」「无效」这类带指责的技术词。

## 正例反例
正例：「链接已失效，请让发件人重新发一次。」
反例：「403 Forbidden：请求被拒绝。」

## 证据与边界
> "technical jargon like ‘form post error’, ‘unspecified error’ and ‘error 0x0000000643’" —— GOV.UK / Error message

边界：面向开发者的接口文档、状态页可以保留错误码；面向终端用户的界面不行。引文点名的是英文用词，中文对应的是「非法」「禁止」「系统异常」这类同样带机器味的词，处理方式一致。
