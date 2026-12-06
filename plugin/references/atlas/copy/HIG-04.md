---
id: HIG-04
type: rule
stance: suggestion
title: 错误信息要给一条出路
summary: 不写「密码太短」，写「改成什么样的密码」
domain: copy
scope: [web]
platform: any
context: zh
detect: judgment
source_tier: guideline
evidence:
  - ref: apple-hig
    loc: "Writing / Best practices / Write clear error messages"
    relation: quote
    note: 不指责，并说清能做什么来修
    clause: "Writing > Best practices > Write clear error messages"
    url: "https://developer.apple.com/design/Human-Interface-Guidelines/writing"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
每条错误信息都要说清「怎么改」，并且不指责用户：描述现状不够，要给出下一步动作。

## 为什么
规范要求错误尽量贴近出问题的地方显示、不指责、并说清能做什么来修复；它还点名 oops、uh-oh 这类感叹词通常多余，听起来不真诚。规范进一步说：如果光靠语言解决不了、且影响很多人的错误，那是回头改交互的信号。

## 体征
「输入有误」「操作失败，请重试」「密码太短」；配上「哎呀！」「出错了呢～」；错误只说哪里不对，不说改成什么。

## 修复
给每条错误补一个可执行的下一步：「请输入完整的手机号」「请选择开始日期，不能晚于今天」；删掉感叹词、抱歉和责备（你忘了／非法）；把错误放在对应字段旁边，而不是页面顶部。

## 正例反例
正例：「验证码已过期，请重新获取。」
反例：「哎呀，出错了！请稍后再试。」

## 证据与边界
> "avoid blame, and be clear about what someone can do to fix it" —— HIG / Writing

边界：规范面向 App 内的报错文案（含表单校验）。它对「语言救不了」的情况明确指了另一条路——改交互；所以有些错误的正解是去掉那一步，而不是把文案写得更漂亮。
