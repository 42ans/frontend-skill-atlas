---
id: IDP-13
type: rule
stance: constraint
title: 导航地标里放链接列表
summary: 地标里散着一堆裸链接，读屏听不出它们是一组
domain: a11y
scope: [web]
platform: web
severity: P2
detect: scanner
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.128 / Navigation Regions"
    relation: quote
    note: 地标区域应包含无序链接列表，以成组传达共同用途
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
导航地标区域应当包含一个无序链接列表。

## 为什么
原书说，用无序列表是在沿用 HTML4 时代就有的导航惯例：列表把链接成组，向辅助技术传达它们有共同用途；而且 CSS 失效时，带项目符号、蓝色下划线的列表本身仍然一眼就是导航（p.128）。

## 体征
`<nav>` 里直接并排若干 `<a>`，没有 `<ul>`；读屏念出「导航」之后是一串没有分组的链接；关掉 CSS，这些链接连成一行普通文字，看不出这是一个导航区。

## 修复
用 `<nav><ul><li><a href="…">…</a></li></ul></nav>`，一个链接一个 `li`；列表符号用 CSS 去掉，但不要为了好看把 `ul`/`li` 从标记里删掉。

## 正例反例
正例：`<nav><ul><li><a href="/about">关于</a></li></ul></nav>`。
反例：`<nav><a href="/about">关于</a><a href="/contact">联系</a></nav>`。

## 证据与边界
> "landmark regions should contain an unordered list of links." —— p.128

边界：原书讲的是导航地标（p.128）。像「跳到主内容」这样的单个链接、以及正文里的行内链接，不需要包成列表。把 `role="navigation"` 加在 `<ul>` 上而不是 `<nav>` 上，原书没讨论。
