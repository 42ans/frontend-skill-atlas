---
id: ETS-06
type: rule
stance: suggestion
title: 强调词不带标点
summary: 加粗只给词，标点留在正文里
domain: typography
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-elements-of-typographic-style
    loc: "p.60 / Rhythm & Proportion"
    relation: quote
    note: 粗体强调时把标点留在正文字体里
review: unreviewed
modality_check: 原文是「usually best」（通常最好），语气是建议；本库沿用 suggestion，断言写「不要」但边界里明确了整块粗体等例外。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
用加粗强调词句时，不要把紧随其后的标点一起加粗；让标点留在正文字体与字重里。

## 为什么
书的说法是：用粗体强调词时，通常最好把标点留在背景里，也就是留在正文字体里（p.60）。标点只起分隔作用，加粗它会让停顿本身获得强调——读者读到的节奏因此被多按了一下。

## 体征
一段里「注意：」加粗成「**注意：**」；粗体短语末尾的句号也被拉粗；行内强调让整行字重忽轻忽重。

## 修复
加粗范围只覆盖实词，标点与空格保持常规字重；用 `font-weight` 只包住文字节点，不让标点进入标签。

## 正例反例
正例：「保存前请**确认版本号**。」——句号仍是常规字重。
反例：「保存前请**确认版本号。**」

## 证据与边界
> "When boldface is used to emphasize words, it is usually best to leave the punctuation in the background, which is to say, in the basic text font." —— p.60

边界：整块引用或标题整体为粗体时无所谓「背景」，不必迁就；这条针对正文内联强调。
