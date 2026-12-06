---
id: GOVUK-08
type: rule
stance: constraint
title: 故障页不用术语与幽默
summary: 404 与 500 页面不写错误码术语，也不用玩笑话
domain: copy
scope: [web]
platform: govuk
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: govuk-design-system
    loc: "Patterns / Page not found pages"
    relation: quote
    note: 禁用术语与幽默词
    clause: "Patterns → Page not found pages → Do not use"
    url: "https://design-system.service.gov.uk/patterns/page-not-found-pages/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

页面不存在或服务故障时，不要写「404」「bad request」「500」这类技术术语，也不要写玩笑话。

## 为什么

GOV.UK 的理由藏在语境里：用户不关心服务器的说法，只关心「我要的东西还在不在、接下来怎么办」。术语会把人推回技术世界，幽默在用户着急时会被读成敷衍。

## 体征

「Oops，404 了，这个页面去火星了 🚀」——技术术语加幽默，用户仍然不知道下一步做什么。

## 修复

一句话说清状态，再给一条出路：「这个页面不存在。回到首页，或用搜索找你要的内容。」

## 正例反例

正例：这个页面不存在。你可以回到首页，或搜索书名。
反例：404 Not Found / 哎呀，页面走丢了！

## 证据与边界

> "technical jargon like 404 or bad request" —— GOV.UK / Page not found pages
> "informal or humorous words like oops" —— GOV.UK / Page not found pages

服务端调试信息可以留在日志里，不要出现在用户看到的页面上。这条只管面向用户的文案。
