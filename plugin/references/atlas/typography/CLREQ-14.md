---
id: CLREQ-14
type: pattern
stance: suggestion
title: 中文正文混排仍用中文标点
summary: 正文是中文就用中文标点，公式密集的科技书除外
domain: typography
scope: [web]
platform: web
detect: judgment
source_tier: guideline
evidence:
  - ref: clreq
    loc: "4.1 Characters & encoding（p.23）"
    relation: quote
    note: 中西混排原则用中文标点，科技文献可例外
    clause: "4.1 Characters & encoding（字符与编码）"
    url: "https://www.w3.org/TR/clreq/#h_encoding"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

正文以中文为主时，中西混排原则上仍用中文标点、遵守中文用法；只有公式密集的科技书才可统一改用西文句号与省略号。

## 为什么

原文把它写成「原则上」：标点的宽度、挤压与断行规则都跟着正文语言走；科技文献里公式与西文标点密集混排时，统一用西文标点才排得动——这是原文自己留的口子，不是通融。

## 体征

中文句子以「.」或「,」收尾，间隔只有半个字，整段右缘因此偏紧；长段里的引号是键盘直出的 "，与中文引号混在一篇里。

## 修复

中文正文的句号、逗号、顿号、破折号、省略号一律用全角中文标点；与公式、代码并列的科技文本另定体例，但不要在一篇里混两套。

## 正例反例

- 正例：中文句子以「。」收尾，破折号用「——」。
- 反例：中文句子写「因此, 结论成立.」，句号是西文点。

## 证据与边界

> "When Western texts are mixed with Han characters, Chinese style punctuation and its common usage should be used in principle" —— 4.1 Characters & encoding（p.23）

来源笔记 CLREQ-PUN-15。边界：原文用 should … in principle，并明确给科技文献留了例外。代码块、API 名、版本号所在的语境里，中文标点反而添乱——这是体例选择，不是能机器判定的对错。
