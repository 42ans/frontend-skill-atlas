---
id: CLREQ-22
type: rule
stance: constraint
title: 拉丁字母与数字交给排版引擎
summary: 比例、等宽字体交给引擎，别退回全角 ASCII
domain: typography
scope: [web]
platform: any
severity: P2
detect: scanner
source_tier: book
evidence:
  - ref: clreq
    loc: "p.22"
    relation: quote
    note: 引擎可处理比例、等宽字体，不必退回全角块
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
现今的排版引擎可以按需处理比例字体或等宽字体，文本不必再退回用全角 ASCII 的拉丁字母与数字。

## 为什么
原书未展开；引文只说排版引擎已能按需处理比例字体与等宽字体，不必再强迫用户退回全角块。

## 体征
内容里存着「ＡＢＣ」「１２３」这类全角字符，搜索半角的「v2」搜不到，字体回退和排序也和半角不一致。

## 修复
把内容里的全角拉丁字母与数字替换为半角 ASCII；需要等宽对齐时交给字体与排版引擎，不再靠全角字形撑宽。

## 正例反例
正例：正文写半角的 v2 与 2026。
反例：按钮文案存成「Ｖ２」，按 v2 搜索不到。

## 证据与边界
> "Nowadays, typesetting engines allow for proportional or monospace fonts, as required, rather than forcing the user to resort to the old fullwidth blocks" —— p.22

边界：引文的落点是「交给排版引擎」，没有逐字写「存储」；中文版把这条落在文本储存层，本条按英文引文的强度收窄，不外推到所有全角字符。中文标点、全角符号不在本条范围。
