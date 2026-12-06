---
id: DATA-27
type: technique
stance: suggestion
title: 缺口用空心描边块
summary: 表达缺口就用只有描边的空心块，让空可见
domain: dataviz
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.175"
    relation: quote
    note: 缺口只描边，让空可见
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
表达「缺口」时，用只有描边、内部留空的块来画；空出来的视觉本身就在说明缺了多少。

## 为什么
原书：空心让「空」真的可见，从而强化「这里是一段缺口」的含义。

## 体征
未满足的需求和已满足部分都用实心填充，只换颜色；读者看到两块实心面积，读不出「缺」。

## 修复
把缺口段从实心填充改成透明填充加描边，保留外轮廓、内部不填色；同一张图里不要让空心另有「无数据」的含义。

## 正例反例
正例：堆叠条里已满足段实心，未满足段只描边、内部留空。
反例：缺口段填浅灰实心，和已完成段只差一个色相。

## 证据与边界
> "The unmet need is depicted by an outline only, to visually show empty space, reinforcing that this represents a gap." —— p.175

边界：原书的例子是堆叠条形里的「未满足需求」；空心也可能被读成「无数据」，同一张图里两种含义不要共用空心。缺口若不是一段连续区间（而是散点缺失），空心块未必表达得出来。
