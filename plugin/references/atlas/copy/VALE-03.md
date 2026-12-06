---
id: VALE-03
type: rule
stance: constraint
title: 冗长短语换成短说法
summary: in order to → to，prior to → before
domain: copy
scope: [web]
platform: any
context: en
severity: P2
detect: scanner
source_tier: wheel
evidence:
  - ref: gds-vale-styles
    loc: "gds-style-guide-technical.md:326"
    relation: quote
    note: 规范把 in order to 直接标成多余
    clause: "gds-vale-styles gds-style-guide-technical.md:326"
    url: "https://github.com/alphagov/gds-vale-styles/blob/main/gds-style-guide-technical.md"
  - ref: gds-vale-styles
    loc: "gds-style-guide-technical.md:329"
    relation: quote
    note: 这类词可以拆成「你实际在做什么」
    clause: "gds-vale-styles gds-style-guide-technical.md:329"
    url: "https://github.com/alphagov/gds-vale-styles/blob/main/gds-style-guide-technical.md"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
英文文案里出现 in order to、prior to、due to the fact that 这类多词冗语即算毛病；换成一个短词，意思不变。

## 为什么
规范把 in order to 标成 superfluous（多余），并说这些词可以拆成「你实际在做什么」；vale 的 TooWordy 把它们收进替换表。

## 体征
"In order to apply, prior to ..." 一句话里连着两个冗语；按钮说明写 "in order to continue"，正文却写 "to continue"。

## 修复
按替换表改短：a number of→some、by means of→with、due to the fact that→because、each and every→each、first and foremost→first、for the purpose of→to、in accordance with→under、in excess of→more than、in lieu of→instead of、in order to→to、in the event that→if、in the near future→soon、prior to→before、with respect to→about、whether or not→whether。

## 正例反例
正例：To apply, you need a reference number.
反例：In order to apply, you need a reference number.

## 证据与边界
> "in order to (superfluous - do not use it)" —— gds-style-guide-technical.md:326
> "With all of these words you can generally replace them by breaking the term into what you’re actually doing." —— gds-style-guide-technical.md:329

边界：vale 的 215 个 token 里，单字词（multiple、maximum、however、it is）在界面文案里误报太多，不搬；只抄多词、改写无歧义的一小撮。引用与代码里的短语不判（<code>/<pre>/<blockquote>/<q> 跳过）。「generally」在这里是风格偏好，不覆盖法律或合同原文。
