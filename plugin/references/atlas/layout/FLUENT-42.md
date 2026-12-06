---
id: FLUENT-42
type: technique
stance: suggestion
title: 图形居中、文字左对齐
summary: 图文混排时两套对齐线各管一头
domain: layout
scope: [web]
platform: fluent
detect: render
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Layout / Object alignment"
    relation: quote
    note: 图形居中、文字左对齐是组合图文的做法
    clause: "Layout / Object alignment"
    url: "https://fluent2.microsoft.design/layout/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

把图形与内容组合在一起时，图形在容器里居中，文字左对齐。

## 为什么

原文用 a good tip 引出这条，属于经验做法而非硬规定；它没有解释原因，也没说所有图文组合都适用。

## 体征

图文卡片里图标靠左、文案右对齐，出现两条互相打架的对齐线；标题居中、正文也居中，长句换行后两侧参差；图形与文字各自沿不同的边对齐，卡片重心飘。

## 修复

把图形块在容器里居中，文字块左对齐并共用同一条左边界；同一组里只保留一条文字对齐线。多行文字不要居中对齐，除非是标题或短标签这类单行内容。

## 正例反例

正例：空状态里插画居中，下面两行说明文字左对齐。反例：插画贴左上角，说明文字右对齐，两组边线交错。

## 证据与边界

> "A good tip when combining objects with content is to align objects centrally and to align text left." —— Layout / Object alignment

边界：原文自己标成 a good tip，是经验之谈，不是禁令；居中的营销版式、居中的单行标题都还成立。它只针对「图形 + 内容」的组合，不涉及纯文本版式或表格对齐。文字该不该限制行长不在本条射程。
