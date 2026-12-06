---
id: CLREQ-17
type: rule
stance: constraint
title: 中西间距不在中文标点前后调整
summary: 中文点号前后不加中西间距，只加在汉字与西文之间
domain: typography
scope: [web]
platform: any
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: clreq
    loc: "p.101"
    relation: quote
    note: 点号前后不调整中西间距
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
中西混排时，汉字与西文之间的间距不在中文点号（停顿号、句末号）的前后调整。

## 为什么
原书未展开（这是一条位置豁免）。

## 体征
「你好，world」里逗号前后各插一个窄空格，标点被推开；或标点前出现一道不该有的缝。

## 修复
只在实际相邻的汉字与西文字母或数字之间加间距，且加在字与字之间；标点前后不调整。

## 正例反例
正例：「版本 v2，明天发布」只在「本」与「v」之间留间距。
反例：给「，」前后也加空格，标点浮在句子中间。

## 证据与边界
> "Tracking or spacing of Western alphas or European numerals is not adjusted before or after Chinese pause or stop punctuation marks" —— p.101

边界：引文只列了中文停顿号与句末号；括号、间隔号等其他标点的内外侧，原文另有规定，本条不代为扩写。这是「哪里不加」，不是「哪里都加」。
