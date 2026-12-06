---
id: CLREQ-07
type: pattern
stance: suggestion
title: 中文正文不做行尾悬挂
summary: 中文出版物没有悬挂点号的惯例，别默认开
domain: typography
scope: [web]
platform: web
detect: scanner
source_tier: guideline
evidence:
  - ref: clreq
    loc: "6.1.3 Hanging punctuation at line end（p.77）"
    relation: quote
    note: 中文出版物多数不悬挂行末点号
    clause: "6.1.3 Hanging punctuation at line end（行尾点号悬挂）"
    url: "https://www.w3.org/TR/clreq/#hanging_punctuation_marks_at_line_end"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

绝大多数中文出版物不在行尾悬挂点号；悬挂是日文做法的延伸，不是中文默认。

## 为什么

原文的说法是：悬挂能免去文字与点号在两行之间来回搬动，但中文出版界没有这个惯例，它是由日文排版要求延伸出来的做法。原文用的是 Most，不是全部。

## 体征

正文右缘探出一个在版心之外的「，」或「。」，其他行都在版心内，右缘出现单点凸起、下一条水平线被戳破。

## 修复

不要给正文加 hanging-punctuation: allow-end；行末标点改用挤压处理（text-spacing-trim，落地需确认支持）。

## 正例反例

- 正例：行末「，」被压成半字宽，仍留在版心内。
- 反例：行末「。」挂在版心外，与下一行首字对不齐。

## 证据与边界

> "Most Chinese publications do not use hanging punctuation at line end." —— 6.1.3 Hanging punctuation at line end（p.77）

来源笔记 CLREQ-LB-12。边界：原文是 Most 而非 all，诗词、图说等特殊版式有人用。hanging-punctuation 目前只有 Safari 支持，写了也未必生效——所以这条是「别默认开」，不是「禁止」；真要悬挂还得放弃「只挂一个」的控制，CSS 没有那个开关。
