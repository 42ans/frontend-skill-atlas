---
id: PUNCT-05
type: rule
stance: constraint
title: 一句里不用两个冒号
summary: 「提示：请在设置：隐私里关闭」——第一个冒号该改成句号
domain: typography
scope: [web]
platform: any
detect: scanner
source_tier: book
severity: P2
evidence:
  - ref: tushu-bianji-jiaodui-shouce
    loc: "PDF p.89 / 书页 74 / 标点符号用法规范·冒号"
    relation: quote
    note: 黎洪波、利来友《图书编辑校对实用手册》（第五版）
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

一个句子里只能有一个冒号。第二个冒号说明这里其实有两层结构，第一层应该用句号断开。

## 为什么

规范写的是「在一个句子里不能出现两重冒号」，并给了改法：通常把第一个改为句号。冒号的职能是引出下文，一句里引两次，读者就要在两层「下文」之间找从属关系。

## 体征

- 「提示：请在设置：隐私里关闭」
- 「注意：以下操作：会清空数据」
- 「原因：缓存：已损坏」

## 修复

把第一个冒号改成句号，句子拆成两句；或者把第二层改成顿号、括号、破折号。

## 正例反例

正例：提示：请在「设置 → 隐私」里关闭
反例：提示：请在设置：隐私里关闭

正例：原因：缓存已损坏。
反例：原因：缓存：已损坏

## 证据与边界

> "在一个句子里不能出现两重冒号。" —— p.89

边界：时间「10：30」、比例「3：1」这类数字之间的冒号不算；URL 与代码里的冒号不算；已经被句号隔开、分属两句的冒号不算。

**这条是机器判的**：`lib/core/scan/rules/cn.mjs` 里 PUNCT-05 按「。！？」切句，再数句内全角冒号，数字夹着的排除。
