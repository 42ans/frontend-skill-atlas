---
id: GDS-04
type: rule
stance: constraint
title: 法律行话必留，就配平实摘要
summary: 原文照发，另配一份平实摘要
domain: copy
scope: [web]
platform: any
context: zh
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: gds-style-guide
    loc: "A–Z / L / Legal content"
    relation: quote
    note: 必须发布法律行话时，要写平实英语摘要
    clause: "A–Z of GOV.UK style / L / Legal content"
    url: "https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style#legal-content"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
内容必须保留法律原文（要照原文发布）时，另写一份平实语言摘要，不能只把原文丢给读者。

## 为什么
规范承认有些法律行话非留不可，但把它定性为「出版物」：既然是要发布的出版物，就应当配一份平实英语摘要。原文负责法律效力，摘要负责让人看懂。

## 体征
页面只有一段粘来的法条或合同全文，没有摘要、没有「这对你意味着什么」；用户滚到底仍不知道自己的义务。或者摘要在页面最底部，长度和原文差不多。

## 修复
在原文之上加一小段摘要，按顺序回答：这件事是什么、对谁有影响、什么时候要做、不做会怎样；摘要用日常词，原文折叠或放到次级区域并标「法律原文」。摘要句数按内容定，不要写成第二份法条（本处 3–5 句为应用值，非原书）。

## 正例反例
正例：条款全文上方先给「这项规定要求你在 30 天内申报，逾期会被罚款」。
反例：整页只有一大段法条原文，标题写「相关规定」。

## 证据与边界
> "If you have to publish legal jargon, it will be a publication so write a plain English summary." —— A–Z 词条：Legal content / p.7

边界：条件句「If you have to publish」——只在必须照原文发布时适用。能改写的内容直接按 GDS-03 改写，不要既留原文又加摘要来充当已解释。
