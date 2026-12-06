---
id: VOICE-05
type: rule
stance: constraint
title: 出事涉及钱和数据时不许轻佻
summary: 故障造成实质损失时，卖萌比冷冰冰更伤人
domain: copy
scope: [web]
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: conversational-design
    loc: "p.79 / Ch.3 The Principles in Practice"
    relation: quote
    note: 用「医生烧病历再耸耸肩」划出幽默的界
conflicts:
  - GOVUK-06 / GOVUK-07（GOV.UK / Error message）：GOV.UK 要求错误文案删掉「抱歉」「请」，本条在有实质损失时要求真诚道歉。情境：本条管用户可见的故障通知（数据丢失、转账失败），不进字段级错误模板；字段级仍按 GOV.UK。两侧都记，不裁决。
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
系统故障造成实质损失时不能轻佻，尤其涉及个人数据丢失的场合。这时恰当的是真诚道歉加一条快速补救路径，而不是一个玩笑或一个哭脸。

## 为什么
原书比较两种品牌化处理：早期 Twitter 的 fail whale 把宕机变成文化符号，那可以；但如果故障让人真的损失了什么——原书的比喻是医生烧了你的病历再耸耸肩说「Oops」——就不行了。

## 体征
支付失败页写「哎呀，钱包君有点小情绪」；数据丢失提示配一张哭脸插画；错误页上的玩笑比补救入口更显眼。

## 修复
涉及扣款、丢数据、不可撤销操作的失败页，换成三件东西：发生了什么、你的数据现在怎样、下一步点哪里。把玩笑和拟人化自称从这一页删掉。

## 正例反例
正例：「你的 3 份未保存草稿还在，重新打开可恢复。」
反例：「哎呀，今天的服务器有点小脾气～」

## 证据与边界
> "What isn’t charming is being too glib if the system failure causes a serious setback, especially anything involving the loss of personal data." —— p.79

边界：原书只划了「有真实损失的失败不能轻佻」这条线，没有反过来给低风险场景开「必须可爱」的口子。门槛是后果的严重程度，不是错误代码的类型；同样的网络错误，在试玩页和转账页分属两侧。
