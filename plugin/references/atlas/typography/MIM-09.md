---
id: MIM-09
type: rule
stance: constraint
title: 多行正文不许居中或右对齐
summary: 行首漂移会让每次换行都要重新找起点
domain: typography
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: designing-with-the-mind-in-mind
    loc: "Ch.11 / Reading is Unnatural"
    relation: quote
    note: 行首不齐会让眼睛回错位置
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
多行正文不要居中或右对齐，应当左对齐，让每行起点保持同一水平位置。

## 为什么
书的机制解释是：文字居中或右对齐时，每行的起点都在不同水平位置，自动的眼球回扫会落到错的地方，读者只能有意识地去调整注视点（Ch.11）。这个调整本身不该发生——阅读是后天学会的技能，任何额外的定位成本都会让阅读退回逐字状态。

## 体征
长段落居中；发票、对照表右侧的长句；正文块右对齐排到参差左侧。

## 修复
正文左对齐、左边缘齐平；居中只用于短标题、单行标语与请柬式版面。

## 正例反例
正例：三行以上的段落一律左对齐。
反例：一段五行的说明文字居中排版。

## 证据与边界
> "If text is centered or right-aligned, each line of text starts in a different horizontal position. Automatic eye movements, therefore, take our eyes back to the wrong place, so we must consciously adjust our gaze to the actual start of each line." —— Ch.11 / Reading is Unnatural

边界：这条针对**多行连续正文**；短标题、诗歌、卡片上的单行数字、右对齐的数值列（表格金额）不受此限——它们的对齐另有理由。
