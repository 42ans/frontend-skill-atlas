---
id: GDS-05
type: rule
stance: constraint
title: 名目词换成「是什么、拿它做什么」
summary: 不写 proforma，说清它是什么、怎么用
domain: copy
scope: [web]
platform: any
context: zh
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: gds-style-guide
    loc: "A–Z / P / Proforma"
    relation: quote
    note: 不用 proforma，用平实语言说它是什么
    clause: "A–Z of GOV.UK style / P / Proforma"
    url: "https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style#proforma"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
只有内部人懂的流程名目词不要直接写出来；先说它是什么（模板、表格），再说清拿它做什么。

## 为什么
规范在 Proforma 条下要求：不要用 proforma，用平实语言说它是什么——例如模板或表格；并且要具体说明拿它做什么。名目词省掉了「这东西是什么」和「拿它怎么办」两个信息。

## 体征
表单说明写「请提交 proforma」「下载相关材料」；用户不知道要下什么、填完交给谁。或者页面列出「手续」「材料」若干，每一项都要点开才知道是不是自己要的那份。

## 修复
把名目词换成「名词＋用途」：proforma 改成「一份模板，用来填写你的联系方式」；「相关材料」改成具体文件名，并在旁边写交到哪里、什么格式。一个名目词对应一个具体物件，不要用「材料」「手续」打包。

## 正例反例
正例：下载这份表格，填好后寄回上表中的地址。
反例：请提交 proforma 及相关材料。

## 证据与边界
> "Do not use proforma - say what it is in plain English: a template or form, for example." —— A–Z 词条：Proforma / p.11

边界：规范只点名 proforma 一个词；原则适用于同类内部名目（「相关材料」「手续」），但不要求把行业通用术语也换成大白话——术语见 GDS-06。
