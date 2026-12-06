---
id: GDS-03
type: principle
stance: suggestion
title: 法律内容也用平实语言
summary: 条款不是「必须端着写」的例外
domain: copy
scope: [web]
platform: any
context: zh
detect: judgment
source_tier: guideline
evidence:
  - ref: gds-style-guide
    loc: "A–Z / L / Legal content"
    relation: quote
    note: 法律内容同样可以用平实英语写
    clause: "A–Z of GOV.UK style / L / Legal content"
    url: "https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style#legal-content"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
法律、条款、政策说明不是「必须端着写」的例外，仍然用平实语言，把复杂信息简单呈现出来。

## 为什么
规范在 Legal content 条下说得很直接：法律内容照样可以用平实英语写。它给的理由是用户要能看懂，复杂信息应当被简单地呈现——难懂不是法律文体的必要成本。

## 体征
条款页整段被动语态、多层嵌套从句、「兹」「依据……之规定」；用户在页面上找不到「我要做什么、什么时候做」。一段话里三个「前述」「该等」，指代对象要回读两遍才确定。

## 修复
保留条款结构（条、款、项、生效日期），把解释句改成主谓宾短句，一条只讲一件事；「依据 X 之规定，Y 应于 Z 前完成」改成「你必须在 Z 前完成 Y（依据 X）」。期限、金额照抄，不改数。

## 正例反例
正例：你必须在 3 月 31 日前提交申报表。
反例：申报义务人应于规定期限届满前履行申报义务。

## 证据与边界
> "Legal content can still be written in plain English." —— A–Z 词条：Legal content / p.7

边界：原文是「can still be written」——允许并鼓励，不是要求删掉所有法律措辞。必须逐字发布的原文、免责声明，按 GDS-04 另配平实摘要，而不是改写原文。
