---
id: SPC-04
type: rule
stance: constraint
severity: P2
title: 不为填满空间加数据
summary: 不为凑满版面加数据，只加有明确用途的元素
domain: space
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.100 / 不要为填满空间加数据"
    relation: quote
    note: 不要因为页面还有空位就加数据或加元素，只加有明确目的的东西
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

不为填满版面添加数据或元素，每个数据点都要能说出用途。

## 为什么

原书用一句话直接点出「为加数据而加数据」这种错误做法。作者的理由是空位本身不构成信息需求，补进去的数据会稀释真正要传达的那几条。

## 体征

- 图表为填满坐标区加了与问题无关的序列，或补齐到整年度的空月份。
- 卡片网格为凑满最后一行，塞进占位卡片或低价值指标。
- 仪表盘上每个空槽位都被填了一个数字，读者不知道该看哪个。

## 修复

逐个删掉「只为填满而存在」的序列、指标、卡片；留下的每一项都要能回答「读者拿它做什么决定」。版面仍然空，就调布局（减列、居中、加留白），不用数据去补。

## 正例反例

正例：三列数据撑不满四列网格，改成三列布局。
反例：给趋势图补一条「其他」序列，只为了让线看起来密一些。

## 证据与边界

> "Never add data just for the sake of adding data" —— p.100

边界：这条约束针对「为凑版面而加」。出于完整性必须列出的字段（法规要求、对账明细）属于另一类需求，应按必要性判断，不受此条限制。
