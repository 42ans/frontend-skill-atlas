---
id: RU-SP-03
type: rule
stance: constraint
title: 组外间距要大于组内间距
summary: 用间距分组时，组与组之间要留得比组内更大
domain: space
scope: [web]
platform: any
severity: P1
detect: render
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.99 / Ch.3 Layout and Spacing"
    relation: quote
    note: 原书要求组外间距大于组内间距
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
凡是用间距把一组元素连起来，都要保证组外间距大于组内间距。

## 为什么
原书的因果是：间距分不清归属时，用户读起来吃力，界面难懂，而难懂的界面总是更难看（p.96–99）。原书举的最坏情况是表单里把数据填进了错的字段。

## 体征
表单里「标签—输入框」的间距和两个字段组之间的间距一样大（都 16px）；标题下方留白与标题上方留白相等，读者分不出标题属于哪一段；列表项间距与行高相当，几条长文本糊成一片。

## 修复
组内用小的那一档、组间用大的那一档：标签与输入框 8px，字段组之间 32px；标题上方的间距改为下方的 2 倍以上；列表项间距若与行高相当，就把它加到行高的 1.5–2 倍（8px / 32px / 1.5–2 倍均为应用值，非原书）。横向排列的按钮组同理，组间用 group gap、组内用细间距。

## 正例反例
正例：标签与输入框 8px，字段组之间 32px。
反例：标签、输入框、下一个标签之间全是 16px，看不出哪一行配哪个框。

## 证据与边界
> "always make sure there’s more space around the group than there is within it" —— p.99

原书的前提是「靠间距连接」的组：已经有边框或背景色明确分隔的卡片、面板不受此约束（p.96 开头）。原书同时指出横向排列也会犯同样的错（p.99）。
