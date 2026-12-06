---
id: ETS-18
type: rule
stance: suggestion
title: 屏幕正文选低对比字体
summary: 高反差细笔画在小屏上会糊成灰雾
domain: typography
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-elements-of-typographic-style
    loc: "p.193 / The State of the Art"
    relation: quote
    note: 屏幕正文要低对比、大身、开字怀、结实字尾
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
屏幕上的连续正文应优先选低对比度、字身较大、字怀开放、字尾结实、配平板衬线或无衬线的字体；不要用高反差、纤细笔画的书籍体做正文。

## 为什么
书在讲屏幕排印时给了这条清单：适合屏幕的正文通常低对比、大身、开字怀、结实字尾，并且配平板衬线或干脆无衬线（p.193）。屏幕分辨率低，细笔画会被抗锯齿糊成灰雾，读者为看清字形而分心——读得慢，却说不清为什么。

## 体征
用细体 Didone 做 14px 正文；小字号下反白文字糊成一团；正文里笔画最细处几乎消失。

## 修复
正文用 x-height 较大、笔画均匀的字体，字号与字重给足（见 `TYPO-04`）；高反差字体只留给大标题与展示性文字。

## 正例反例
正例：开源无衬线（如 Inter、Source Sans）做 16px 正文。
反例：细体 Didone 做 14px 正文，屏幕上灰成一片。

## 证据与边界
> "Good text faces for the screen are therefore as a rule faces with low contrast, a large torso, open counters, sturdy terminals, and slab serifs or no serifs at all." —— p.193

边界：这本书成书在高分屏普及之前；如今高 DPI 与 200% 缩放下，高反差字体的限制可以放宽，但**小字号正文**仍是同一结论。
