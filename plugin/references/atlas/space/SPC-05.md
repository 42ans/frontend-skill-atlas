---
id: SPC-05
type: technique
stance: suggestion
title: 非段落元素要拉开更大间距
summary: 引文插图等非段落内容用更大外边距与正文分开
domain: space
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.105 / 非段落元素加大间距"
    relation: quote
    note: 用更大的外边距把引文、插图等补充内容与段落文字分开
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

引文、插图这类非段落内容，用比段落更大的外边距与正文隔开。

## 为什么

原书建议对不是 `<p>` 的补充内容给更大的 margin，把正文与旁支分开。作者的理由是段间距表示「还在同一段话里」，换到引文或插图需要更强的停顿，否则读者会顺读过去。

## 体征

- 引文块与上下段的间距和普通段间距一样，读者当成正文一路读下去。
- 插图紧贴文字，图注混进段落，分不清哪行属于图。
- 侧栏里的补充说明与主栏正文粘在一起，扫读时被跳读。

## 修复

给 `blockquote`、`figure`、`pre`、`aside` 等非段落元素设独立外边距，取段间距的 1.5–2 倍；让段落仍用基础值，用差值制造停顿。（1.5–2 倍为应用值，非原书）

## 正例反例

正例：段间距 1em，`blockquote { margin: 2em 0 }`，引文前后都明显断开。
反例：`blockquote { margin: 0 }`，只靠左侧竖线区分，上下仍与正文连成一片。

## 证据与边界

> "To separate supplementary content such as blockquotes and illustrations from the paragraph text, you can apply a greater margin for anything that isn’t a <p>" —— p.105

边界：适用于以正文为主的长文版面。表单、列表、工具栏里每一项都是同类节点，拉大个别项的外边距反而破坏节奏。
