---
id: GOVUK-01
type: rule
stance: suggestion
title: 错误信息复用问题里的词
summary: 标签写「收货地址」，错误就别写「该字段」
domain: copy
scope: [web]
platform: any
context: zh
detect: judgment
source_tier: guideline
evidence:
  - ref: govuk-design-system
    loc: "Error message / How it works / Match up error messages to labels"
    relation: quote
    note: 错误要沿用问题或标签里的措辞
    clause: "Error message > How it works > Match up error messages to labels"
    url: "https://design-system.service.gov.uk/components/error-message/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
错误信息要复述问题（或字段标签）里的词，让人一眼看出它在说哪一栏；页面顶部的错误汇总与字段旁的句子用同一句。

## 为什么
GOV.UK 说错误信息应当直接沿用问题或 fieldset 标签里的语言，这样才能和对应字段对得上；错误汇总还要求与字段旁的措辞保持一致，因为这条信息要能在脱离上下文时也读得懂、少费脑子。

## 体征
标签写「每周工作多少小时？」，错误写「此字段为必填项」；标签写「地址第一行」，错误写「输入无效」；同一个错误在汇总里换个说法再说一遍。

## 修复
把标签里的关键词搬进错误句：「请输入每周工作多少小时」「请输入地址第一行，通常写楼号和街道」；错误开头用命令式动词（输入／选择／填写）；汇总与字段旁用同一句话，不要各写一版。

## 正例反例
正例：标签「收货地址第一行」→ 错误「请输入收货地址第一行，通常写楼号和街道」。
反例：标签「收货地址第一行」→ 错误「该字段不能为空」。

## 证据与边界
> "Error messages should directly include language from the question or fieldset label." —— GOV.UK / Error message

边界：GOV.UK 面向政府表单，按字段状态给模板句。对话式界面、列表加载失败这类没有「问题标签」可复述的场景，改用「对象＋发生了什么＋怎么办」，不要硬凑。
