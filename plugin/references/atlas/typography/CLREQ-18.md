---
id: CLREQ-18
type: rule
stance: constraint
title: 中西间距最小挤到 1/8 汉字宽
summary: 中西间距再挤也不能小于 1/8 汉字宽
domain: typography
scope: [web]
platform: any
severity: P1
detect: render
source_tier: book
evidence:
  - ref: clreq
    loc: "p.89"
    relation: quote
    note: 中西间距下限为八分之一字宽
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
行内调整时，汉字与西文之间的间距最小只能压到 1/8 汉字宽，不能再小。

## 为什么
原书未展开（只给下限，没给理由）。

## 体征
两端对齐把「中文A中文」里的缝完全挤没，西文字母贴着汉字，字面糊成一片。

## 修复
给中西间距设下限 1/8 汉字宽，压缩到这个值就停；不要再用负字距或负外边距继续挤。

## 正例反例
正例：挤压后每一处中西交界仍留着 1/8 字宽的缝。
反例：为了齐行把中西间距压到零，西文直接贴住汉字。

## 证据与边界
> "The spacing between Chinese and Western text within a line should be at least one-eighth of the width of a Chinese character." —— p.89

边界：这是「挤压」的下限，不是默认值；默认宽度与拉伸起点见 CLREQ-19，上限见 CLREQ-10。原文只给下限，没规定引擎怎么实现。
