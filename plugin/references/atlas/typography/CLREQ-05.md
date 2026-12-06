---
id: CLREQ-05
type: rule
stance: constraint
severity: P2
title: 两字宽标点是一个整体
summary: 破折号、省略号、乙式括号占两字，不该拆到两行
domain: typography
scope: [web]
platform: web
detect: render
source_tier: standard
evidence:
  - ref: clreq
    loc: "6.1.2.1 Punctuation marks（p.76）"
    relation: quote
    note: 占 2 em 的标点视为不可分单元
    clause: "6.1.2.1 Punctuation marks（6.1.2 Prohibition rules for unbreakable marks）"
    url: "https://www.w3.org/TR/clreq/#h-unbreakable_marks_punctuation"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

占两个汉字宽的标点（乙式括号、破折号、省略号）应视为一个整体，不拆到两行；但多个这样的标点连排时，允许把它们拆开。

## 为什么

原文只给规则，不给理由——它把这类标点定义为占 2 em 的不可分单元。连排时例外，是因为不让拆就没有换行机会，规则会把自己顶死。

## 体征

「——」上一行一个、下一行一个；「……」被切成三个点加三个点；行末只剩半个括号，另一半掉到下一行行首。

## 修复

优先用单码位字符替掉两个码位拼法（破折号 U+2E3A；省略号可用两个 U+2026 或 U+22EF）；必须拼两个码位时，把整串包进 white-space: nowrap 的 span。

## 正例反例

- 正例：破折号用 U+2E3A 单字，永远整体换行。
- 反例：两个 U+2014 拼成破折号，恰好断在中间。

## 证据与边界

> "The following punctuation marks should be considered as one unit and take up 2 em of space." —— 6.1.2.1 Punctuation marks（p.76）

来源笔记 CLREQ-LB-08。边界：CSS 没有「2 em 不可拆」的原生开关，nowrap 是手工补丁，会占掉该行其他位置的断行机会；连排可拆这条不是漏洞，是原文就留的例外。
