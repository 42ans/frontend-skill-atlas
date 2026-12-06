---
id: APG-20
type: rule
stance: constraint
title: 名字用界面上的可见文字
summary: 按钮写着「删除」，名字里却是「移除」，读屏和屏幕说的不是一回事
domain: a11y
scope: [web]
platform: web
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Rule 2: Prefer Visible Text"
    relation: quote
    note: 能用可见文字命名就用，维护、防错、翻译三头都省
    clause: "APG — Rule 2: Prefer Visible Text"
    url: "https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

界面上有能当名字的可见文字时，就用这段文字当可访问名称。

## 为什么

引文把三条理由并排列出：少维护（同一份文字不必改两处）、防 bug（两套名字不会对不上）、少翻译（名称不必单独送去翻一遍）。机制上，可见文字和 `aria-label` 是两份独立字符串，改文案的人只改看得见的那份（机制推断：另一份看不见，改的时候想不起来）。

## 体征

- 按钮上写着「删除」，`aria-label="移除"`，读屏念「移除 按钮」。
- 工具条图标旁有可见文字「搜索」，按钮却写 `aria-label="search"`，站内两套词。
- 改版把「保存」换成「发布」，名字里还是「保存」，读屏停在旧词上。

## 修复

让可见文字本身成为名字：把文字放进元素里（纯图标按钮用 `.visually-hidden` 包一段），删掉另写的 `aria-label`；文字在元素外时，用 `aria-labelledby` 指向它的 `id`。

## 正例反例

正例：`<button>删除</button>`，名字就是「删除」。
反例：`<button aria-label="移除">删除</button>`，读屏念「移除」。

## 证据与边界

> "When a user interface includes visible text that could be used to provide an appropriate accessible name, using the visible text for the accessible name simplifies maintenance, prevents bugs, and reduces language translation requirements." —— APG — Rule 2: Prefer Visible Text

边界：引文说的是「could be used」（能拿来当名字的可见文字），不是把界面上所有可见文字都塞进名字；纯图标按钮没有可见文字，不在本条内（名字必须有，见 IDP-05）。它也没涉及全站用词一致——那是 WCAG-12 的事。与 APG-23 相邻：本条管名字从哪取词，APG-23 管同角色之间不能重名。
