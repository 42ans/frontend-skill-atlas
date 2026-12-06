---
id: CLREQ-21
type: rule
stance: constraint
title: 汉字成行时字框紧贴
summary: 中文正文默认密排，字间不加额外空白
domain: typography
scope: [web]
platform: any
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: clreq
    loc: "p.94"
    relation: quote
    note: 成行时字框紧贴，不加额外空白
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
汉字排成行时，原则上字框彼此紧贴，字与字之间不加额外空白，这就是密排。

## 为什么
原书未展开（只给默认做法）。

## 体征
整段中文正文被全局加了字距，字与字之间出现均匀的缝，行长和阅读节奏都散了。

## 修复
把中文正文的字距从具体值改回 normal，并清掉源码里用来撑开字间的全角空格。

## 正例反例
正例：正文密排，只有标题另做疏排。
反例：全局给正文加字距，字与字之间都出现一条缝。

## 证据与边界
> "When composing a line with characters, in principle, no extra spacing appears between their character frames." —— p.94

边界：原文有「原则上」；密排是默认，不是所有场合都不许加字距——标题、图说等疏排场合见 CLREQ-20。
