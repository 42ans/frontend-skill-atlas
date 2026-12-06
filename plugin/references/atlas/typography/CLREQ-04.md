---
id: CLREQ-04
type: rule
stance: constraint
severity: P0
title: 点号不进首、开引号不结尾
summary: 点号与结束类不进首，开始类不结尾，避头尾最硬一条
domain: typography
scope: [web]
platform: web
detect: render
source_tier: standard
evidence:
  - ref: clreq
    loc: "6.1.1 Prohibition rules for line start and line end（p.74）"
    relation: quote
    note: 基本级禁则：结束类不进行首、开始类不行尾
    clause: "6.1.1 Prohibition rules for line start and line end（行首行尾禁则）"
    url: "https://www.w3.org/TR/clreq/#prohibition_rules_for_line_start_end"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

点号（逗号、句号、顿号、分号、冒号、问号、叹号）、结束引号、结束括号、结束书名号、连接号、间隔号、分隔号不应出现在行首；开始引号、开始括号、开始书名号不应出现在行尾。

## 为什么

原文给的理由是阅读顺畅与体例一致（smooth reading experience and consistency of style）：标点脱离它标记的文字、单挂在行首或行尾，会把语义切成两截。

## 体征

某行以「，」或「。）」开头；某行以「《」或「“」结尾，正文到下一行才开始；窄栏里连续几行都在同一侧错位。

## 修复

正文容器加 line-break: strict（CSS 没有原文的分级开关，strict 是基本级的超集；只想做到基本级时最接近的是 normal）；确认中文字体已加载，字体缺失时 UA 会退回更松的规则；不要用 word-break: break-all，它会把禁则一起废掉。

## 正例反例

- 正例：行末「，」被挤回上一行，或连同前一个字一起推到下一行。
- 反例：行首孤零零一个「。」，因为容器设了 word-break: break-all。

## 证据与边界

> "should not appear at the line start. Opening quotation marks, opening parentheses, and opening angle brackets should not appear at the line end." —— 6.1.1 Prohibition rules for line start and line end（p.74）

来源笔记 CLREQ-LB-02，原文称这是最推荐的一级。边界：CSS 只有 line-break 的 auto / loose / normal / strict / anywhere 五档，没有原文「基本级 / 严格级」的分级开关；各浏览器对严格级的落实并不统一（破折号、省略号是否一并禁首就有差异）。窄栏遇长西文单词时，本条与「西文单词不拆行」会打架，此时让标点落行首比撕开单词好。
