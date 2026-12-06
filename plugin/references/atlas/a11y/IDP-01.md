---
id: IDP-01
type: rule
stance: constraint
title: 焦点样式可以换，不能删
summary: 删掉 outline 又不给替代，键盘用户看不到焦点在哪
domain: a11y
scope: [web]
platform: web
severity: P0
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.62 / A Paragraph"
    relation: quote
    note: 允许替换浏览器默认焦点样式，但禁止只删不换
modality_check: "p.62 'You can replace these default styles, but you should never just remove them.' —— 替换=can、删除=should never，断言取的是后者，未越界（2026-11-13 核）"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
浏览器默认的焦点样式可以被替换，但绝不能只删掉而不提供替代。

## 为什么
原书把键盘可用拆成三条条件：元素可聚焦、聚焦的元素可见、元素获得焦点时焦点状态可见（p.62）。焦点样式是用户唯一能看出「现在操作的是哪个元素」的信号，删掉它，前两条就白做了。

## 体征
样式表里有 `a:focus { outline: none }` 或 `*:focus { outline: 0 }`，却找不到任何替代的焦点规则。用 Tab 走一遍：焦点落在链接或按钮上时外观毫无变化，只能靠猜自己在哪。

## 修复
把删除改成替换。书里的做法是给 `a:focus` 换背景色（并用 text-shadow 撑出填充范围，p.63），效果比许多浏览器默认的细虚线清楚；用原生 outline 也可以，只要它在背景上看得见，并且不要设 `outline: none`。不确定时用 `:focus-visible` 而不是干掉所有 `:focus`。

## 正例反例
正例：`:focus-visible { outline: 2px solid currentColor; outline-offset: 2px }`（数值为应用值，非原书）。
反例：`*:focus { outline: none }`，全站焦点彻底隐身。

## 证据与边界
> "You can replace these default styles, but you should never just remove them." —— p.62

边界：这条管的是键盘可到达的元素。若 `outline: none` 的同时给了对比足够的背景色或边框替代（书里的 background-color 方案），不算违反。焦点指示需要多高对比度，原书没给数值，本条不补。
