---
id: BDV-06
type: rule
stance: constraint
title: 堆叠条内段不能跨类比较
summary: 各段不在同一基线上，长度天然不等价
domain: dataviz
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.103 / Part II 图表类型"
    relation: quote
    note: 要比较就拆成并排小图，各自坐自己的基线
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要拿堆叠条内部的各段做跨类比较。它们不在同一基线上，长度不可比；要比较就拆图。

## 为什么
书的解法是拆图：应对「基线在变」的办法是把图拆开，让每条序列各自坐在自己的纵基线上，做成并排的小多图（p.103）。堆叠条里只有最下面那段与零对齐，其余各段的起点随上层浮动——读者看到的「长度」是浮动的差值，不是量。

## 体征
同一类组合里蓝色段与其他类蓝色段被拿来比长短；不同列的同色段看起来差很多，但数值接近；有人用堆叠条回答「哪一类增长最快」。

## 修复
要比较同一序列的跨类趋势，拆成并排小多图（各自零基线）；只看构成比例时用 100% 堆叠条，并明确「比的是占比不是量」。

## 正例反例
正例：五个渠道各自一张小条形图并排，同一纵轴。
反例：一根堆叠条里比三个渠道的第二段谁更长。

## 证据与边界
> "One way to address the changing baseline is to break the graph apart so that each series sits on its own vertical baseline. This is a small multiples graph, arranged side by side." —— p.103

边界：这条禁止的是**跨段比较量**；看单一列的构成（谁占多少）仍然成立，因为各段拼起来等于总量。
