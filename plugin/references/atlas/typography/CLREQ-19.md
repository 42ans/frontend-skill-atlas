---
id: CLREQ-19
type: rule
stance: constraint
title: 拉伸从默认值起，同行等量
summary: 拉伸中西间距从默认宽度起加，同一行要等量
domain: typography
scope: [web]
platform: any
severity: P2
detect: render
source_tier: book
evidence:
  - ref: clreq
    loc: "p.91"
    relation: quote
    note: 拉伸从默认宽度起加
  - ref: clreq
    loc: "p.91"
    relation: quote
    note: 同行多处等量，上限半个汉字宽
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
行内需要拉开时，中西间距从默认宽度开始加；同一行里有多处中西交界，要按同样的量处理，最多到半个汉字宽。

## 为什么
原书未展开（只给起点与等量要求）。

## 体征
两端对齐后同一行里两个「中文English」缝隙一宽一窄，行尾像被撕开。

## 修复
以默认中西间距为起点，把该行所有中西交界加同一个值；不要只给行尾那一处补空白。

## 正例反例
正例：一行三处中西交界都加同样的量。
反例：只在行尾那处加宽，前面的交界保持原样。

## 证据与边界
> "The spacing between Chinese and Western text within a line should be expanded starting from the default width" —— p.91
> "If there are multiple instances within a single line, they should be adjusted in the same way, up to a maximum of half the width of a Han character." —— p.91

边界：原文说「从默认宽度起」，不是「必须拉伸」；不需要对齐时保持默认即可。上限见 CLREQ-10，本条只管起点与同行等量。
