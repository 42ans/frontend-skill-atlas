---
id: CLREQ-09
type: rule
stance: constraint
severity: P1
title: 中文段间不加间距
summary: 段距为 0，前段末行与后段首行同段内行距
domain: typography
scope: [web]
platform: web
detect: judgment
source_tier: standard
evidence:
  - ref: clreq
    loc: "6.2.1.1 First-line indents（p.80）"
    relation: quote
    note: 中文书籍段与段之间不加额外空距
    clause: "6.2.1.1 First-line indents（6.2.1 Paragraph adjustment rules）"
    url: "https://www.w3.org/TR/clreq/#first_line_indents"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

中文书籍排版中各段落之间不加间距；前段末行、后段首行与段内行距保持一致。

## 为什么

原文用「原则上」起头，并马上给了替代解释：段落后面插入空行，通常表示一节或一章的结束，而不是段距——空行在中文体例里被留给了「节」这一级。

## 体征

每个 <p> 带 1em 上下边距，正文段落之间出现比行距宽一截的缝，读者会把每段都当成新小节的开始。

## 修复

正文 p { margin-block: 0 }，段落分隔靠 text-indent: 2em；小节分隔用 margin-block-start 单独做，不要用空段落撑。

## 正例反例

- 正例：段落之间只有首行缩进，纵向节奏与行距一致。
- 反例：p { margin: 16px 0 }，正文里一条条比行距宽的缝把段落切碎。

## 证据与边界

> "there is no extra spacing between paragraphs in Chinese books" —— 6.2.1.1 First-line indents（p.80）

来源笔记 CLREQ-PAR-04。边界：原文描述的是书籍。Web 上大量短段落（列表式正文、卡片、移动端）段距为 0 更难扫读，此时「段距 + 不缩进」是同一节列出的另一套合法体例，不是错——改体例要整篇一起改，不要一段一套。
可检测性：归人看——与 CLREQ-08 在网页上互斥（缩进 vs 段距），取哪条要看文体，机器判不了。
