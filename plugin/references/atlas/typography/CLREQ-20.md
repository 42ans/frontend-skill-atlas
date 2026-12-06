---
id: CLREQ-20
type: rule
stance: suggestion
title: 疏排用于标题图说与儿童读物
summary: 疏排（加字距）留给标题、图说、儿童读物
domain: typography
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: clreq
    loc: "p.95"
    relation: quote
    note: 疏排用于标题图说等短文本
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
在每个字之间加入固定量的空白叫疏排，常用于字数少的标题、图说、诗词和儿童读物。

## 为什么
原书未展开（只列适用场合）。

## 体征
正文段落被加了均匀字距，中文读起来字与字断开，像排字没对齐。

## 修复
正文回到密排（letter-spacing: normal）；只在短文本上按固定量加字距。原书列的是印刷场合——字数不同的报头、图表题注、短诗、以儿童为主要读者的出版物（p.95）；对应到网页是短标题、图说、亲子/儿童读物这类短文本，**这层对应是我们的判断，原书没有谈网页**。

## 正例反例
正例：四字标题按固定量疏排，正文保持密排。
反例：给整段正文加字距，读起来每个字都孤零零。

## 证据与边界
> "It is common in books to increase the tracking between each character frame (i.e. loose setting) for the following cases" —— p.95

边界：原书列的是书籍排版的场合，且没有给具体字距值；网页正文不属于这些场合。具体加多少要另定，本条只给适用范围。
