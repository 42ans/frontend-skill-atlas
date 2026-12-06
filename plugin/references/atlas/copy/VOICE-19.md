---
id: VOICE-19
type: rule
stance: constraint
title: 一句话 15–20 个词
summary: 英文句子按 15–20 词写，这是《牛津平实英语指南》的线
domain: copy
scope: [web]
platform: any
severity: P2
detect: scanner
source_tier: book
evidence:
  - ref: content-design
    loc: "p.55 / Writing content"
    relation: quote
    note: 短句建议的出处与数值
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
英文句子以 15–20 个词为目标区间：该书在「把句子写短」一节里，引用《牛津平实英语指南》的建议作为这条线。

## 为什么
原书说这不是它一个人的主张，并把短句挂在两条更前面的原则上：只回应用户的需求，以及尊重读者的时间和他们所处的环境。

## 体征
一条提示里出现 35 个词、两层从句的句子；同一段里三个 which；读者要读第二遍才知道主语是谁。

## 修复
超过 20 词就断句；断完检查每句是否只剩一个动作或一个条件，多出来的另起一句。

## 正例反例
正例：「We deleted the old file. You can restore it for 30 days.」
反例：「We have deleted the old file, which you can still restore for the next 30 days, after which it will no longer be available.」

## 证据与边界
> "The Oxford Guide to Plain English recommends 15–20 words per sentence." —— p.55

边界：数字来自对《牛津平实英语指南》的转引，不是本书自己的测量，也没说是上限还是目标区间。它针对英文；中文不能按词数换算，只能借「一句一个动作」这个精神。
