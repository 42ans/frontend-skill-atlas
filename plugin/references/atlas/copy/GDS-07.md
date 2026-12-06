---
id: GDS-07
type: rule
stance: constraint
title: 别用 FAQ 兜结构
summary: 内容按用户需求组织，不另设 FAQ
domain: copy
scope: [web]
platform: govuk
context: zh
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: gds-style-guide
    loc: "A–Z / F / FAQs"
    relation: quote
    note: GOV.UK 不用 FAQ；从用户需求写就不需要
    clause: "A–Z of GOV.UK style / F / FAQs (frequently asked questions)"
    url: "https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style#faqs-frequently-asked-questions"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不另设 FAQ 区块：内容按用户需求组织，问题自然落在该在的位置，不需要一份按问题堆起来的清单。

## 为什么
规范在 FAQs 条下直接规定 GOV.UK 不用 FAQ，并给出理由：从用户需求出发写内容，就不会需要 FAQ。按它的说法，FAQ 常是结构没写清的补丁，而不是独立的内容形态。

## 体征
页面底部挂「常见问题」十几条，其中一半与正文重复、一半本该写进对应步骤；用户先读正文、再读 FAQ 才发现答案。或者正文按机构流程组织，FAQ 用来补用户真正会问的那几个问题。

## 修复
把每条 FAQ 拆回它该在的位置：步骤里的疑问并入该步骤，概念解释并入首次出现处，边界与例外写成独立小节；确实无处安放的才留下，并改写成陈述句，不要再以问句形式堆在页尾。

## 正例反例
正例：「谁需要申报」写成正文里的一节，紧跟「怎么申报」。
反例：正文讲完流程，页尾再挂十几条 FAQ，把同样的内容问一遍。

## 证据与边界
> "Do not use FAQs on GOV.UK. If you write content by starting with user needs, you will not need to use FAQs." —— A–Z 词条：FAQs / p.4

边界：这是 GOV.UK 的明文政策，不是所有站点的禁令（platform 标 govuk）。中文产品文档里 FAQ 可以作为搜索入口，但不该承担本该由结构承担的解释职责。
