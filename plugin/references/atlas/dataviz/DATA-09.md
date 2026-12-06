---
id: DATA-09
type: technique
stance: suggestion
title: 直接标注替代图例
summary: 多系列在线端标名字，省掉图例往返
domain: dataviz
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.169 / Ch.6 Dissecting Model Visuals"
    relation: quote
    note: 线直接标注，不必在图例与数据间往返
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
多系列折线把系列名直接标在线端，省掉图例与数据之间来回查对的功夫。

## 为什么
原书：图例逼着眼睛在说明与数据之间往返；把标签放在它所描述的数据旁边（邻近原则），这一步就省掉了（p.112）。p.169 的示范图里各条线直接标注，所以不存在在图例与数据之间来回查对的工作。

## 体征
图例在右上角，六条线颜色相近，读者要用手指顺着颜色找线；或者图例只写「系列 1…系列 6」。

## 修复
把系列名放到线的末端或起点旁边，颜色与线一致；线太密时只给强调的那条加标签。标签放不下就先减少系列，而不是把图例做小。

## 正例反例
正例：三条趋势线在右端分别写「今年」「去年」「目标」，没有图例。
反例：同样的三条线配一个右上角图例，读者要反复对照颜色。

## 证据与边界
> "The various lines in the graph are labeled directly, so there’s no work going back and forth between a legend" —— p.169

边界：适用于系列少、线端有空间的折线；系列多到线端放不下时，原书的替代是拆成小多图或减少展示的数据（p.247–250），而不是硬塞标签。热图的颜色标尺仍然要保留（p.59），那是图例该留的地方。
