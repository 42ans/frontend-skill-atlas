---
id: ETS-14
type: rule
stance: suggestion
title: 页面比例如同音程选协和
summary: 先定一个可命名的比例，再派生栏宽与边距
domain: typography
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-elements-of-typographic-style
    loc: "p.160 / Shaping the Page"
    relation: quote
    note: 页面比例像音乐里的音程，有协和也有不协和
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
定版式基准时，先取一个可命名的协和比例（如 2:3、3:5、5:8 或接近 1:1.618）作为起点，再据它派生栏宽与边距；不要随手沿用框架默认容器宽度。

## 为什么
书的类比是音程：页面的比例就像音乐里的音程，在特定语境下有些是协和的，有些是刺耳的（p.160）。同一个比例在不同语境里效果不同，但「有一个可命名的比例」和「随便取宽」是两种完全不同的起点——后者每次调整都在重新发明。

## 体征
栏宽、边距、图片高度各自独立取值；改设计时每次都要重新试数；版心宽高比说不出是什么。

## 修复
先选一个比例作为基准（可来自内容：文本块、图片尺寸），把栏宽、边距、图文块尺寸都从这一个基准派生；派生关系写进文档，改基准即全局联动。

## 正例反例
正例：版心按 5:8 定，栏宽与边距都是它的等分或倍数。
反例：容器 1200、内边距 24、图片高 320，三者互不相关。

## 证据与边界
> "The proportions of a page are like an interval in music. In a given context, some are consonant, others dissonant." —— p.160

边界：这条讲的是**起点的选择**，不是要求整页严格按黄金比排；必须迁就第三方组件或广告位固定尺寸时，只能局部借用。
