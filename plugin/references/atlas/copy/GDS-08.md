---
id: GDS-08
type: rule
stance: constraint
title: 摘要不重复标题和正文
summary: 摘要补标题和正文没说的那句
domain: copy
scope: [web]
platform: any
context: zh
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: gds-style-guide
    loc: "A–Z / S / Summaries"
    relation: quote
    note: 摘要不得重复标题或正文
    clause: "A–Z of GOV.UK style / S / Summaries"
    url: "https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style#summaries"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
摘要的职责是补标题和正文没说的那一句：不重复标题，也不重复正文，要具体。

## 为什么
规范在 Summaries 条下列了要求：摘要要清楚、具体，不重复标题或正文。重复占掉一行却不给新信息，读者还得回正文找那句真正有用的话。

## 体征
标题「申请学生贷款」，摘要「如何申请学生贷款」；或摘要把正文第一句原样抄一遍；列表页每条摘要都像标题的复读。反过来，摘要写成「点击了解详情」，同样没有新信息。

## 修复
摘要写「谁、能得到什么、有什么条件」里标题没覆盖的那一项；删掉与标题重复的词；一条摘要只补一个新信息。写完后遮住标题读一遍，如果能独立回答一个问题，才算合格。

## 正例反例
正例：标题「学生贷款」→ 摘要「全日制学生最多可贷 1.2 万英镑，毕业后再还」。
反例：标题「学生贷款」→ 摘要「关于学生贷款的信息」。

## 证据与边界
> "not repeat the title or body text" —— A–Z 词条：Summaries / p.15

边界：规范同一段还要求摘要短、以句号结尾，本处只搬「不重复」这一条。列表页摘要、卡片描述、meta 描述都适用；详情页首段不是「摘要」，不受这条约束。
