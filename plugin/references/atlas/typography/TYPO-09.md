---
id: TYPO-09
type: principle
stance: suggestion
title: 层级可以靠字重、字距、对齐
summary: 标题不必只放大字号，字重字距对齐同样承担层级
domain: typography
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: on-web-typography
    loc: "p.102 / Ch.5 Headlines"
    relation: quote
    note: 标题也可用字重、字距、对齐来强调
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

标题不必只靠加大字号来与正文拉开距离：字重、字距、对齐（以及颜色）同样能承担层级，字号可以不那么夸张。

## 为什么

原书说标题多数情况下表现为更大的字，但也「可以」用字重、字距、对齐或颜色来强调。把全部层级都压在字号上，阶梯会越拉越陡，相邻档越来越挤，能用的档位越来越少。

## 体征

一页里从 12px 到 64px 有九档字号，相邻两档常常只差 2px，读者分不出相邻层级；全站字重只有一种、行距只有一种，所有层级都靠尺寸顶，版面像被拉伸的目录。

## 修复

给某一级标题配一组非字号手段：h3 用 600 字重 + 全大写加字距（或固定的对齐差），字号降一档；同一层级只用同一组手段，别把字重、字距、对齐混着叠。

## 正例反例

- 正例：h3 与正文同为 18px，h3 用 600 字重 + 加字距 + 上边距，层级清楚而字号不涨。
- 反例：所有层级都靠字号：12/14/16/18/20/24/32/40/64 九档挤在一起，像九种互不相干的文字。

## 证据与边界

> "you can also opt to emphasize them through weight, spacing, alignment" —— p.102

原书这句是「也可以」，是在字号之外的备选，不是要你把字号降下来；同页它还警告标题太小会削弱层级。所以这条用于「字号够大、层级还不清」的场合，不能给过小的标题开脱。字距一项另有总则：不轻易改字体设计师给的字距（p.132），收紧或放开都要有理由。
