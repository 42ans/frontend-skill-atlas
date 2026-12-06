---
id: ETS-08
type: rule
stance: suggestion
title: 有标题的首段顶格起排
summary: 缩进只用来分开没被标题隔开的段落
domain: typography
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-elements-of-typographic-style
    loc: "p.63 / Structural Forms & Devices"
    relation: quote
    note: 最简单地起一段，就是从左边距顶格开始
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
已有标题宣告起点的正文块，应当从左边距顶格起排、不加首行缩进；首行缩进只用于没有被标题隔开的连续段落。

## 为什么
书说最朴素的起段方式就是从边距顶格开始（p.63）。缩进是一个信号，本意是「新的一段开始了」；前面已经有标题在宣告起点时，这个信号就重复了——读者会以为缩进处又是一个新的层次。

## 体征
每个小标题下的第一段也缩进两字；全站段落既有缩进又有段间距；读者把缩进读成「另一节」。

## 修复
标题后的第一段顶格；只有连续段落之间才用缩进或段间距，两者选一套，不要同时用。

## 正例反例
正例：小标题 + 顶格正文，段与段之间留一段间距。
反例：小标题 + 缩进正文 + 段间距，三重信号叠在一起。

## 证据与边界
> "The simplest way of beginning any block of prose is to start from the margin, flush left, as this paragraph does." —— p.63

边界：这是拉丁文的惯例；中文正文的段首缩进是另一套传统（`CLREQ-08`：中文段首缩两个字），两者不冲突——**不要混用**：中文按中文体例，西文按西文体例。
