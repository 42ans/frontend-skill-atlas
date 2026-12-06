---
id: GDS-10
type: rule
stance: constraint
title: 缩写首次出现要展开
summary: 首次出现给全称，后文再用缩写
domain: copy
scope: [web]
platform: any
context: zh
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: gds-style-guide
    loc: "A–Z / C / COTS"
    relation: quote
    note: 第一次用到缩写时就要解释它
    clause: "A–Z of GOV.UK style / C / COTS"
    url: "https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style#cots"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
缩写第一次出现时，要在同一处给出全称，不能假定读者知道它是什么。

## 为什么
规范在 COTS 条下要求：首次使用时就解释这个缩写。全称给过一次之后，后文才可以直接用缩写——它要解决的是「读者第一次撞见这个短名」的问题。

## 体征
正文第一段就写「按 CIS 申报」，全篇没有出现过 Construction Industry Scheme；或全称藏在页面最底部的小字、折叠区块里。同一个缩写在同一页反复出现，每次都不解释。

## 修复
在缩写首次出现处写成「全称（缩写）」或「缩写（全称）」，后文统一用缩写、不必每次重复展开。页面只有一个缩写时也要展开；全称太长时，展开后允许后文只用缩写。

## 正例反例
正例：商业现货软件（COTS）可以直接采购。
反例：COTS 可以直接采购。

## 证据与边界
> "Explain the acronym at first use." —— A–Z 词条：COTS / p.3

边界：规范点名的是英文缩写，但「首次出现给全称」与语言无关，中文里的 API、SKU、GST 同样适用。展开时全称在前还是缩写在先是语言习惯问题；GOV.UK 另有的「缩写在前」（如 Bacs）属英语专名惯例，本批未搬。
