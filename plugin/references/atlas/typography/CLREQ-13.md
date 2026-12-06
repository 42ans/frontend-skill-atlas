---
id: CLREQ-13
type: rule
stance: constraint
severity: P2
title: 横排用弯引号，直排改直角引号
summary: 引号形式跟着书写方向换，不按内容固定
domain: typography
scope: [web]
platform: web
detect: render
conflicts: [TYPO-15]
source_tier: standard
evidence:
  - ref: clreq
    loc: "5.2 Quotations & citations（p.41）"
    relation: quote
    note: 大陆体例：横排弯引号、直排直角引号
    clause: "5.2 Quotations & citations（引文）"
    url: "https://www.w3.org/TR/clreq/#h_quotations"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

中国大陆的体例是横排用弯引号（“ ” ‘ ’）、直排改用直角引号（「」『』）；引号形式跟着书写方向换。

## 为什么

原文把它写在引文体例里：横排通常用弯引号，直排则换成直角引号。理由是字形朝向——弯引号的字面方向是按横排设计的，竖起来排就歪了。

## 体征

直排段落里出现横排的“ ”，字形歪向一侧、与竖列不平行；或一篇文章从横排改直排后，引号仍是弯的。

## 修复

用 quotes 定义两套引号，配 content: open-quote / close-quote，按 writing-mode 切换；不要在正文里写死引号字符，否则换方向就要全文重排。

## 正例反例

- 正例：直排段落显示「」，横排段落显示“”，切换方向时引号跟着换。
- 反例：直排页面里全是“ ”，字面朝向与竖列错位。

## 证据与边界

> "In horizontal writing, quotation marks are usually used. But in vertical writing, use corner brackets instead." —— 5.2 Quotations & citations（p.41）

来源笔记 CLREQ-PUN-10。边界：地区差异要用 lang 分，不要按繁简分——香港、台湾的横排也常用直角引号，原文在 4.1 明确要求按「地区」而不是「繁体/简体」配置规则。与 TYPO-15（页面输出真弯引号）表面冲突：那是横排西文语境，本条是中文直排语境。CSS 的 quotes 与直排组合行为各浏览器不同，落地需确认支持。
