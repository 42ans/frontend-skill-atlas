---
id: ETS-10
type: rule
stance: suggestion
title: 先只用一个字体家族
summary: 一个家族就能撑起层级，混搭很难保持一致
domain: typography
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-elements-of-typographic-style
    loc: "p.102 / Choosing & Combining Type"
    relation: quote
    note: 多数页面用单一字体家族就能排好
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
排版先从单一字体家族里取层级（字重、字距、大小、大小写），不要一开始就混搭两三个无关字体。同一家族能同时给出变化与统一。

## 为什么
书的判断相当直接：多数页面、乃至多数完整文档，只用一种字族就能排得很好（p.102）。同一家族的字重与宽度变化，天然共享骨骼与比例；混搭两三个不同家族的字体，等于每次都要重新说服读者「它们是同一套语气」。

## 体征
页面里出现三种以上字族；中英文各用一套且风格打架；标题用展示体、正文用衬线、说明用第三套无衬线，没有任何关联。

## 修复
先用一个可变字体或一个有多字重的家族，靠字号、字重、字距、大小写建立 3–5 级层级；确实需要第二家族时，选一个有明确对照关系的（同骨架的衬线/无衬线）。

## 正例反例
正例：一个家族的三档字重 + 两档字号，撑起整页层级。
反例：标题海报体、正文衬线、说明圆体，三种气质互不相干。

## 证据与边界
> "Most pages, and most entire documents, can be set perfectly well with only one family of type." —— p.102

边界：内容确实需要强烈对比（杂志式专题、品牌双字体规范）或该家族缺所需字符集时，第二家族是必要的；中文与西文各用一套字族属于字符集需要，不算「混搭」。
