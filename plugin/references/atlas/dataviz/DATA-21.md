---
id: DATA-21
type: technique
stance: suggestion
title: 品牌色只留一两个当线索
summary: 品牌色只挑一两个当焦点，其余压成灰或黑
domain: dataviz
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.140 / 品牌色只留一两个当线索"
    relation: quote
    note: 品牌色留作少数几个焦点，其余色板压到灰或黑的低饱和区间
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

必须用品牌色时，只挑一两个当「看这里」的线索，其余压成灰或黑。

## 为什么

原话的做法是把品牌色留作焦点，让色板的其余部分保持相对低饱和的灰或黑。品牌色铺满全图时，没有一处比别处更值得看。

## 体征

每个系列都用品牌色；标题、坐标轴、图例、背景填色全是品牌色系；一眼看过去找不到落点。

## 修复

从品牌色里挑一两个当强调色（应用值，非原书），只给结论数据或关键标注；其余系列改用同色相不同明度的灰，或直接用黑与深灰。

## 正例反例

正例：柱状图只有「本期」一根柱用品牌蓝，其余柱深灰。
反例：六个系列各取一个品牌色阶，读者无法判断哪根柱是重点。

## 证据与边界

> "keep the rest of your color palette relatively muted with shades of grey or black" —— p.140

边界：品牌规范要求多色并存（如多条产品线各有主色）时，先保证一套低饱和灰底，只让当前讨论的那条线取品牌色，否则线索互相抵消。（我们的判断）
