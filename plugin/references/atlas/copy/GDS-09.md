---
id: GDS-09
type: technique
stance: suggestion
title: 标签要写明是分类
summary: 别让分类词读成一般形容词
domain: copy
scope: [web]
platform: any
context: zh
detect: judgment
source_tier: guideline
evidence:
  - ref: gds-style-guide
    loc: "A–Z / S / Security classifications"
    relation: quote
    note: 用「被标为某级」而不是「某级的信息」
    clause: "A–Z of GOV.UK style / S / Security classifications"
    url: "https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style#security-classifications"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
当一个词既是分类标签又像普通形容词时，把「这是分类」写出来（「被标为 Official 的信息」），别让它读成一般描述。

## 为什么
规范在 Security classifications 条下说：如果上下文看不出这是密级，就要说明它是分类而不是一般描述——写「information classified as Official」，不写「Official information」。两种写法词一样，读出来的意思不同。

## 体征
卡片上只有「Official」「Secret」一个词当徽标，读者以为是「官方发布」「秘密」的普通形容；同屏还有「Official partner」这种无关用法，两个词长得一样却指两件事。

## 修复
给标签加分类谓语：「密级：Official」「被标为 Official 的信息」；或在标签旁补一句「这是政府信息安全等级，不是发布方身份」。分类词单独出现时，加一个类别名（密级／状态／等级）比加解释更省地方。

## 正例反例
正例：密级：Official（政府信息安全等级）。
反例：页头一个孤零零的「Official」徽标。

## 证据与边界
> "‘information classified as Official’ rather than ‘Official information’" —— A–Z 词条：Security classifications / p.13

边界：规范只处理密级这类「分类词与形容词同形」的情况。同样写法适用于状态、等级、枚举值；普通名词标签（如「草稿」）不需要额外解释，加了反而啰嗦。
