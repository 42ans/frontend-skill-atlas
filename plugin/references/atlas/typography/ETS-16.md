---
id: ETS-16
type: rule
stance: constraint
title: 两端对齐时字距弹性限五分之一
summary: 英文页面字母远多于空格，字距一变整段就花
domain: typography
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: the-elements-of-typographic-style
    loc: "p.192 / The State of the Art"
    relation: quote
    note: 字符间距可调幅度约为词间距的五分之一
review: unreviewed
modality_check: 原文用 should usually be held（通常应控制在），不是 must；本库记为约束，指「两端对齐时不得同比拉伸字距与词距」，边界里已限定只作用于强制两端对齐的场景。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
做两端对齐时，字符间距（含字偶距）的可调幅度应压到词间距弹性的约五分之一以内；不要按同一比例同时拉伸字距与词距。

## 为什么
书的算术很清楚：英文页面上平均字母数量是空格的五倍，所以字符间距允许的弹性通常应控制在词间距弹性的五分之一左右（p.192）。按同一比例拉伸，会让整段文字的颜色忽深忽浅——读者看到的是「花」，不是「齐」。

## 体征
两端对齐后行内字距忽宽忽窄、段落中出现深色与浅色的带；英文页面里单词之间的空格反而没怎么变。

## 修复
优先左对齐（不齐右），保留自然词距；必须两端对齐时，把字距调整限制到词距调整的很小一部分，或直接交给支持断行优化的排版引擎。

## 正例反例
正例：正文左对齐，右侧留自然参差。
反例：两端对齐且字距随行随意拉伸，段面忽明忽暗。

## 证据与边界
> "In English, where on average there are five times more letters than spaces on a page, the allowable elasticity in intra- and intercharacter spacing should usually be held to around one fifth of the elasticity permitted in the spaces between words." —— p.192

边界：这条是英文的比例；中文没有词间空格，字距与标点挤压的规则另有一套（见 `CLREQ-02`、`CLREQ-03`）。不改两端对齐方式时，字距弹性上限这条最容易在网页里被忽略。
