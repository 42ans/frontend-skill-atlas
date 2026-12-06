---
id: GOVUK-05
type: rule
stance: suggestion
title: 标签短、直接、不加冒号
summary: 「请输入您的手机号码：」不是标签，是句子
domain: copy
scope: [web]
platform: any
context: zh
detect: scanner
source_tier: guideline
evidence:
  - ref: govuk-design-system
    loc: "Text input / How it works"
    relation: quote
    note: 标签要短、直接，结尾不加冒号
    clause: "Text input > How it works"
    url: "https://design-system.service.gov.uk/components/text-input/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
字段标签要短、直接，结尾不加冒号；标签本身就是那个问题，不必再套「请输入……」的引导语。

## 为什么
GOV.UK 要求标签短、直接，并且不要在标签末尾加冒号。它还说一页只问一个问题时，标签可以直接充当页面标题，这样读屏用户只会听到一遍；反过来，标签上堆冒号、编号、敬语，等于把同一件事说两遍。

## 体征
「请输入您的手机号码：」「姓名（必填）：」「1. 邮箱地址：」；或者标签上写「信息」，下面再补一行「请填写您的信息」。

## 修复
去掉标签末尾的冒号和「请输入」；标签写成用户脑子里的那个问题（手机号／收货地址）；一页只问一件事时，让标签直接当页面标题，别再写一个重复的 h1。

## 正例反例
正例：标签「手机号」，提示「用于接收取件通知」。
反例：标签「请输入您的手机号码：」。

## 证据与边界
> "They should be short, direct and written in sentence case. Do not use colons at the end of labels." —— GOV.UK / Text input

边界：引文里的 sentence case 是英文特有（英文用句首大写、不逐词大写），中文没有大小写之分，**这条对中文不适用**，别硬套成「首字母大写」。可跨语言搬的是「短、直接、不加冒号」。标签放在输入框上方属于布局，不在文案范围。
