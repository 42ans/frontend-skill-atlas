---
id: USWDS-12
type: rule
stance: constraint
title: 提示的第一句要说明它是什么
summary: 只靠颜色和图标，读屏用户听不出严重程度
domain: copy
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: uswds
    loc: "Alert > Accessibility guidance > Start the alert's text with a word describing the alert type"
    relation: quote
    note: 提示文字的第一个词要写出类型
    clause: "Alert > Accessibility guidance > Start the alert's text with a word describing the alert type"
    url: "https://designsystem.digital.gov/components/alert/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
提示（alert）的文字要从描述类型的词开始——「错误」「警告」「已保存」这类——让人不靠颜色和图标也能判断它是什么。

## 为什么
USWDS 说用户应当能在不依赖颜色、不完全依赖图标形状的情况下理解提示的用途；所以类型要写进第一个词，它可以放在标题里，也可以放在正文开头。类型靠色块和图标传达，读屏和不看颜色的用户就丢了这条信息。

## 体征
红色横幅正文只写「邮箱格式不正确」，没有「错误」二字；绿色横幅写「完成」，用户分不清是保存成功还是提交成功；图标是装饰，读屏念不出来。

## 修复
首个词写类型：「错误：邮箱格式不正确」「已保存」「警告：会话即将过期」；图标加 `aria-hidden="true"`，让文字承担全部信息；颜色只做辅助。

## 正例反例
正例：「错误：请输入 5 位邮编」。
反例：一个红框里只写「输入无效」，没有类型词。

## 证据与边界
> "Specify the type of alert in the first word of its text." —— USWDS / Alert

边界：USWDS 补了一句例外——如果开头写类型反而让提示本身读不懂，可以把类型放进正文里。它同时也要求按严重程度选对类型（信息、警告、成功、错误、紧急），写错类型比不写更糟。
