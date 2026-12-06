---
id: ATOM-15
type: rule
stance: constraint
title: 命名不绑位置与内容
summary: 叫什么由结构定，不叫「首页轮播」或「商品卡片」
domain: system
scope: []
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: atomic-design
    loc: "p.163 / Ch.5 Maintaining Design Systems"
    relation: quote
    note: 名字越不绑上下文，越通用越可复用
  - ref: atomic-design
    loc: "p.163 / Ch.5 Maintaining Design Systems"
    relation: quote
    note: 按内容命名会限制里面能装什么
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
组件名不绑定它所在的位置，也不绑定它装的内容：叫什么由结构决定，不叫「首页轮播」或「商品卡片」。

## 为什么
原书说命名方式会塑造组件的用法：名字越不绑上下文，越通用、越可复用。按位置命名（homepage carousel）会让它只能在首页用；按内容命名（product card）会立刻限制里面能装什么内容。

## 体征
库里有「首页轮播」「详情页推荐位」「618 商品卡片」这类名字；同一个卡片换个内容就要新建一个组件；想复用一个模式时，得先绕过它的名字。

## 修复
用结构命名（carousel、card、list），把位置与内容留给使用处；已经按位置或内容命名的，改名并在条目里注明旧名。做界面盘点、把内容模糊掉再看结构，能帮团队跳出当前页面的语境。

## 正例反例
正例：叫 card，商品、促销、门店都能装。
反例：叫 product card，装促销就得再建一个 promotion card。

## 证据与边界
> "The more agnostic pattern names are, the more versatile and reusable they become." —— p.163

> "naming things in this manner immediately limits what type of content can live inside it" —— p.163

边界：原书同时提醒命名本身很难，并给了做法（界面盘点、把内容模糊掉只看结构）。这条针对承载内容的展示型模式；业务对象命名（订单、发票）原书没有讨论，在领域组件上要自行判断。
