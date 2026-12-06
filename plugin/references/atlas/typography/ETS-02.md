---
id: ETS-02
type: rule
stance: constraint
title: 插入块的垂直空间取整行距
summary: 标题、引文、图注占的高度要是行距的整数倍
domain: typography
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: the-elements-of-typographic-style
    loc: "p.38 / Rhythm & Proportion"
    relation: quote
    note: 偏离正文的块占用的垂直空间应是基本行距的整数倍
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
标题、引文、图注这些插入正文的块，占用的垂直空间应当是基本行距的整数倍，否则正文回不到原来的基线节奏。

## 为什么
书的说法是：每一处偏离正文的地方，其消耗的垂直空间总量都应是基本行距的偶数倍（p.38）。基线节奏像节拍，插入块只要多占半拍，后面每一行都会偏半行——读者说不出哪里不对，只觉得「整页有点乱」。

## 体征
标题上下用 20px 与 28px 的任意边距；引文块加了一段上面 12 下面 18；两栏正文的基线左右不齐。

## 修复
先把基本行距定成一个数（取正文行高），插入块的上下外边距、行高都取它的整数倍；图片与图注也按这个基数留白。

## 正例反例
正例：行距 24px，标题块上下各 24px，引文块上 48 下 24。
反例：标题上 20 下 28，引文上 12 下 18，全部随手取。

## 证据与边界
> "This means that the total amount of vertical space consumed by each departure from the main text should be an even multiple of the basic leading." —— p.38

边界：这是长文与多栏版面的要求；短卡片流、图片自由排布的落地页内容高度自适应，强求整行距对齐反而会造出大量空白。网页里可用 `line-height` 与整数倍 margin 近似实现，不必强行基线网格到像素级。
