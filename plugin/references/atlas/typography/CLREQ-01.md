---
id: CLREQ-01
type: rule
stance: constraint
severity: P1
title: 中文正文两端对齐
summary: 中文正文原则上两端对齐，左齐右不齐是少见例外
domain: typography
scope: [web]
platform: web
detect: scanner
source_tier: standard
evidence:
  - ref: clreq
    loc: "6.2.2.1 Necessity for line adjustment（p.86）"
    relation: quote
    note: clreq 对比西文，指中文正文应两端对齐
    clause: "6.2.2.1 Necessity for line adjustment（6.2 Text alignment & justification > 6.2.2 Line adjustment）"
    url: "https://www.w3.org/TR/clreq/#necessity_for_line_adjustment"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

中文正文原则上应两端对齐；「左齐右不齐」在西文里是常规选项，在中文书籍正文里是少见的例外。

## 为什么

原文的因果是对比出来的：西文两端对齐「靠调词距」成立，中文的行内调整手段不同（紧接着的 6.2.2 才列中文可调的那几处），所以中文正文不采用左对齐，而按两端对齐处理。原文没有给「中文更整齐」这类理由。

## 体征

正文段落右缘呈锯齿，每行末字忽左忽右，与栏线、页脚对不上；查 CSS 看到正文容器是 text-align: left 或 start，全页没有一条对齐的右缘。

## 修复

把正文容器改成 text-align: justify，并用 em 定行宽（如 max-inline-size: 40em）让每行落满整字；清掉为左对齐加的 text-align-last: end 之类覆盖。（40em 为应用值，非 clreq）

## 正例反例

- 正例：article { text-align: justify; max-inline-size: 40em }，中文长文各段右缘成一条直线。
- 反例：正文写 text-align: left，长段落右缘参差，窄栏里出现半行空档。

## 证据与边界

> "the body text in Chinese books are rarely left-aligned, and instead should be justified" —— 6.2.2.1 Necessity for line adjustment（p.86）

来源笔记 CLREQ-ALN-01。边界：原文用的是 should，且限定在「书籍正文」。聊天记录、按钮、代码块、表格单元格、含长 URL 的窄栏都不适合两端对齐——中文 justify 在窄长行里会把字间拉开。Web 的 justify 由 UA 实现，含大量西文的行与末行处理并不稳定。
