---
id: GDS-11
type: rule
stance: constraint
title: 同一个对象只留一个说法
summary: 一个对象一个词，不混同义叫法
domain: copy
scope: [web]
platform: any
context: zh
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: gds-style-guide
    loc: "A–Z / L / local authority"
    relation: quote
    note: 指地方政府时用 local council，不用 local authority
    clause: "A–Z of GOV.UK style / L / local authority"
    url: "https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style#local-authority"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
同一个对象选定一种叫法后，全文统一：决定用 local council，就不再混用 local authority。

## 为什么
规范在 local authority 和 local council 两条下写了同一句替换建议：指地方政府时，尽量用 local council 而不是 local authority。两个词指同一件事，混用只会让读者怀疑这是两套东西。

## 体征
导航写「地方政府」，正文写「本地议会」，帮助页又写「地方当局」；同一份表单里三个词轮换。或者正文用简称、表格标题用全称，读者要停下来确认是不是同一个对象。

## 修复
列一张术语表，一个对象只登记一个词；选定后全局替换同义叫法。确需保留旧词（法律名、专名）时，在首次出现处写「X（即 Y）」，之后仍用选定的那个词。

## 正例反例
正例：全站统一用「地方政府」。
反例：同一页里「地方政府」「地方当局」「本地议会」混用。

## 证据与边界
> "Use local council instead of local authority where possible." —— A–Z 词条：local authority / p.7

边界：原文的「where possible」限定的是选词偏好（local council 优于 local authority），不是「统一」这件事。同一对象允许一个正式全称加一个简称，但再混第三、第四个同义词就不属于此列。
