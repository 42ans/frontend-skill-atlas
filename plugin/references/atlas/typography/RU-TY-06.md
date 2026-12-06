---
id: RU-TY-06
type: technique
stance: suggestion
title: 全大写文本要加字距
summary: uppercase 标签沿用默认字距会难读，通常要加大字距
domain: typography
scope: [web]
platform: any
detect: scanner
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.134 / Use letter-spacing effectively"
    relation: quote
    note: 默认字距为句首大写优化，全大写更难辨
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

全大写文本沿用字体默认字距时更难辨读，通常需要把字距调大。

## 为什么

原书：字体默认字距是按「句首大写 + 其余小写」的混排优化的；全大写时每个字母同高，可辨识的特征变少。

## 体征

12px 的 uppercase 小标签（eyebrow、表头、按钮）字母挤成一团，字母之间的缝隙比小写时还窄，读起来像一长串方块。

## 修复

给 `text-transform: uppercase` 的元素单独加 `letter-spacing`（如 .05em–.1em，该区间为应用值，非原书），并且只把它用在一两个词的短标签上，不要用在句子级文本。

## 正例反例

- 正例：`.eyebrow { text-transform: uppercase; letter-spacing: .08em; font-size: 12px }`。
- 反例：表头直接 `text-transform: uppercase`，letter-spacing 未动，12px 下挤成一条。

## 证据与边界

> "using the default letter-spacing often leads to text that is harder to read" —— p.134
> "As a general rule, you should trust the typeface designer" —— p.132

限定：全书总则是不轻易动字距，加字距只是这条之外的两三个例外（全大写、用宽字距字体做标题时收紧）；原书只说加大字距通常值得，没给具体数值。
