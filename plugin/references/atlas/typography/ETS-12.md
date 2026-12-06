---
id: ETS-12
type: rule
stance: constraint
title: 行长与版心比例先定
summary: 别让容器宽度决定行长
domain: typography
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: the-elements-of-typographic-style
    loc: "p.96 / Choosing & Combining Type"
    relation: quote
    note: 行长要最优、版心要有着落
review: unreviewed
modality_check: 原文用 should（应为），不是 must；本库记为约束，指「行长与版心必须在排内容之前定下来」，边界里已写明手机单栏不必硬套。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
开始排内容之前，先把行宽与版心比例定成明确数值，不要任由容器宽度决定行长。

## 为什么
书的说法把两件事并列：行长应当最优，版心应当比例得当（p.96）。容器宽度是技术约束，不是设计决定；一旦由它决定行长，字号与行距调得再准，也会在某个宽度上崩掉阅读节奏。

## 体征
正文块宽度是「剩下的空间」；宽屏上一行上百字符、窄屏上三十几字符；没有任何 `max-width` 约束。

## 修复
先定行宽上限（按字符数或字号倍数），再定版心（栏数与边距）；正文容器用 `max-width` + 居中，宽屏加大边距而不是拉长行。

## 正例反例
正例：正文 `max-width: 34em` 居中，宽屏留出更大边距。
反例：正文 `width: 100%`，在 4K 屏上一行 200 字符。

## 证据与边界
> "The line length should be optimal and the page impeccably proportioned." —— p.96

边界：这条反对的是「让容器决定」，不是要求每次排版都做版心计算；手机单栏本身接近理想行长，不必硬套桌面版心。
