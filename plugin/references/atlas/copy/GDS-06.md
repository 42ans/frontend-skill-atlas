---
id: GDS-06
type: principle
stance: suggestion
title: 术语不是行话
summary: 该用的术语照用，首次出现解释一次
domain: copy
scope: [web]
platform: any
context: zh
detect: judgment
source_tier: guideline
evidence:
  - ref: gds-style-guide
    loc: "A–Z / T / technical terms"
    relation: quote
    note: 需要时就用技术术语，它们不是行话
    clause: "A–Z of GOV.UK style / T / technical terms"
    url: "https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style#technical-terms"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
专业术语不等于要删掉的行话：该用就用，要处理的只是它第一次出现时读者还不懂的问题。

## 为什么
规范把两者分开：需要时就用技术术语，它们不是行话；真正要做的是在第一次使用时解释它是什么意思。也就是说，要修的是「读者第一次撞见它」，不是术语本身。

## 体征
面向专业读者的页面把「摊销」「久期」全换成「分摊费用」「还款时间」，句子变长且失真；或者反过来，术语首次出现不做任何解释，默认全站读者都懂。

## 修复
保留术语，在首次出现处加一句平实解释（可放括号），后文直接用术语。判断标准是读者是否属于该领域，不是词看起来难不难；面向公众的服务说明另按平实语言处理（GDS-01）。

## 正例反例
正例：久期（债券价格对利率变化的敏感度）越长，价格波动越大。
反例：把「久期」全篇改写成「债券回本的时间」，与原意不符。

## 证据与边界
> "Use technical terms where you need to. They’re not jargon." —— A–Z 词条：technical terms / p.16

边界：原文的前提是「where you need to」——写给需要它的读者。术语解释一次即可，不必每次出现都加括号；面向公众的页面仍要先问「这个词读者是否真的需要」。
