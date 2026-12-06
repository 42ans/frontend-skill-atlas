---
id: CLREQ-08
type: rule
stance: constraint
severity: P1
title: 段首缩两个字
summary: 中文段落首行缩两字宽，用 text-indent: 2em
domain: typography
scope: [web]
platform: web
detect: judgment
source_tier: standard
evidence:
  - ref: clreq
    loc: "6.2.1.1 First-line indents（p.79）"
    relation: quote
    note: 中文出版品段首缩排以两字为标准
    clause: "6.2.1.1 First-line indents（6.2.1 Paragraph adjustment rules）"
    url: "https://www.w3.org/TR/clreq/#first_line_indents"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

中文出版品的段首缩排以两个汉字的空间为标准；多栏排版、每栏字数很少时可改为缩一个字。

## 为什么

原文没有解释为什么是两个字，只说是通常的做法。缩排本身的用途是标示段落起始，与「段间不加空距」是配套体例（见 CLREQ-09）；两者是一套，不是两套。

## 体征

段落靠空行或 margin 分隔，首行却顶格；或缩进只有 1em，看着像西文的首行缩进，和中文正文的方块感不搭。

## 修复

p { text-indent: 2em; margin-block: 0 }；缩进量跟着字号走，不要换算成 px，否则换字号时缩进就不到两个字了。

## 正例反例

- 正例：每段首行缩两字，段与段之间没有空行。
- 反例：首行顶格 + 段间空一行，整篇像没做缩进的西文排版。

## 证据与边界

> "Chinese publications usually apply 2-em wide first-line indents." —— 6.2.1.1 First-line indents（p.79）

来源笔记 CLREQ-PAR-01。边界：原文限定在出版物（书籍、杂志）。Web 上卡片、列表、对话气泡里的短段落缩两字会白吃掉横向空间，此时用段距替代缩进，两者不要同时上——原文把「缩进」「不缩进加段距」列为并列体例。
可检测性：归人看——原文限定在出版物版心；网页上「长文阅读页」与「应用界面」该不该缩进是文体判断，静态扫描只能全量误报。
