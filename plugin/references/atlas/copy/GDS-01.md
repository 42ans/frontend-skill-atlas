---
id: GDS-01
type: rule
stance: constraint
title: 用日常词替机构名目
summary: 能说「罚款」就不写「财务处罚」
domain: copy
scope: [web]
platform: any
context: zh
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: gds-style-guide
    loc: "A–Z / F / fine"
    relation: quote
    note: 规范直接规定罚款写 fine，不写 financial penalty
    clause: "A–Z of GOV.UK style / F / fine"
    url: "https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style#fine"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
同一个意思，能用日常词就不用机构的正式名目：读者说「罚款」，界面就写「罚款」，不写「财务处罚」「行政处罚事项」这类机构自造的名。

## 为什么
规范在 fine 条下只给了一条替换和一句例句：用 fine，不用 financial penalty；例句是「You'll pay a £50 fine」。它没有展开理由，但从例句能看出效果——句子短了，读者不必先把机构名目翻译成自己熟悉的词。

## 体征
正文出现「financial penalty」「罚款决定书」「行政处罚事项」；同一句里再补一个括号（即罚款），说明作者也知道读者不懂。用户读完罚则页，仍要回头查「financial penalty 到底是不是罚款」。

## 修复
把机构名目替换成读者会说的词：financial penalty 改 fine；「行政处罚决定」改「罚款」；「追缴通知」改「补交」。找不到日常词时，改写成「它是什么、拿它做什么」（见 GDS-05），不要新造一个更长的名目。

## 正例反例
正例：你将被罚 50 英镑。
反例：你将被处以 50 英镑的 financial penalty。

## 证据与边界
> "Use ‘fine’ instead of ‘financial penalty’" —— A–Z 词条：fine / p.4

边界：fine 条只处理「罚款」这一对词，不是「删掉所有正式术语」的通令；技术术语另见 GDS-06。中文里替换的是机构自造的行政名目，普通书面词（如「缴纳」）不必强行改成口语。
