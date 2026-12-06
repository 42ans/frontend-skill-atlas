---
id: TYPO-16
type: tell
stance: constraint
title: 表格里的数字要等宽对齐
summary: 数据列用 tabular 数字，否则竖列对不齐、扫读变慢
domain: typography
scope: [web]
platform: web
severity: P2
detect: render
source_tier: book
evidence:
  - ref: on-web-typography
    loc: "p.47 / Ch.3 Tabular figures"
    relation: quote
    note: 等宽数字在竖列里对齐，数据更易扫读
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

表格与数据列里的数字要用等宽（tabular）数字：比例数字的每个数字宽度不同，竖列就对不齐。

## 为什么

原书的因果是扫读：等宽数字按固定间距设计，数字在竖列里能整齐排下来，表格与电子表格的数据因此更容易扫。

## 体征

价目表里数字的位数对齐，但小数点错开、个位不在一条竖线上；整列看起来像锯齿，读者只能逐行读，没法竖着比大小；换成等宽数字后，整列立刻成一条直线。

## 修复

给数据类元素开等宽数字：`td, .num { font-variant-numeric: tabular-nums }`（或 `font-feature-settings: "tnum" 1`）；字体没有 tnum 特性就换一款带的，或退到等宽字体；句子里的数字（年份、金额出现在正文中）不必开。

## 正例反例

- 正例：表格开 `tabular-nums`，一列金额的个位、小数点、千位全部对齐。
- 反例：表格用默认比例数字，1 比 8 窄一半，右对齐之后整列仍然参差。

## 证据与边界

> "Tabular figures keep your numbers lined up nicely in vertical columns" —— p.47

原书说的是 tabular figures 的用途，没有要求所有数字都用：它同时介绍 lowercase（旧式）数字适合 running text（p.45），所以完整分工是「正文里的数字用旧式或比例数字，表格里的数字用等宽」。字体只带一套数字时，这条退化为「选一款带 tnum 的字体」。
