---
id: TYPO-01
type: rule
stance: suggestion
title: 行长拉长，行高要跟着加
summary: 行长与行高成对调：行越长行距越松，行越短行距可越紧
domain: typography
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: on-web-typography
    loc: "p.99 / Ch.5 Measure and line-height"
    relation: quote
    note: 行长变长要靠加大行距补偿眼睛的换行行程
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

行长与行高要成对调整：需要用更长的行长时，就同时加大行距；反过来，处在短行那端时，行距可以更紧。

## 为什么

原书的因果是眼睛的运动：一行里字符越多、行越长，眼睛从行尾跳回下一行行首的行程就越难走完；多出来的行距给这段行程留出余量，也降低看丢行的概率。短行那边行程本来就短，所以可以用更小的行高。

## 体征

双栏博客的正文列被拉得很宽，行高还是从 body 继承来的那一条；读者换行时回头找行首，或者不小心把同一行读了两遍。把窗口缩窄、行长变短之后，同样的行高又显得松散。

## 修复

把行长与行高写在同一个决策里：给正文列限宽时顺手调行高——行长在 65 字符附近配 1.5，行长上到 85 字符配 1.6–1.7；窄栏（45 字符以内）可以把行高收到 1.4 以下。（这几组数值为应用值，非原书；原书只给方向。）

## 正例反例

- 正例：正文列 `max-width: 68ch` 配 `line-height: 1.6`；同一套样式在窄断点里把 `max-width` 收到 45ch，行高同时降到 1.4。
- 反例：全站一条 `line-height: 1.5`，正文列跟栅格走，一行拉得很长，读起来像在扫一张表。

## 证据与边界

> "If you do need to use a longer measure, you’ll want to balance it out by increasing the amount of space between lines" —— p.99

这条只给方向、不给比值：原书没有说行长加多少、行高该加多少，p.99 的两幅对照图是唯一的具体示范。它也不管字号这一维（字号变大要减行高，那是另一条），所以只在「同字号、改行长」时用它。中文这类不用空格断行的排版里，行长要按字数折算，不能直接套西文的字符区间。
