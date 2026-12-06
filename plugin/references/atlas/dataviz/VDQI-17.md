---
id: VDQI-17
type: principle
stance: suggestion
title: 数据密度就是条目数除以面积
summary: 同样大小的版面，能读的数字越多，图越值钱
domain: dataviz
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.155 / Ch.8 Data Density and Small Multiples"
    relation: quote
    note: 原书给数据密度下的定义式
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
一张图的数据密度，等于数据矩阵里的条目数除以图形面积。

## 为什么
原书用一个可算的比值来取代「信息多不多」的模糊感觉（p.155）：分母是版面，分子是能读出来的数字。密度越高，同样的屏幕面积给出的信息越多；而屏幕上放得下远比纸面更密的图。

## 体征
一张卡片里一个巨大的数字配一句解释，占满屏幕；折线图每周只有 4 个点却铺满 1200px 宽；散点图的点大到只能放下 20 个。

## 修复
先算再调：条目数 ÷ 面积（px 或 cm² 都行，统一即可）。同一张图缩到一半还读得清，说明密度可以更高——把它缩下来，把空出来的位置给别的数据。

## 正例反例
正例：一屏里放下 12 组小多图，每组 60 个点。
反例：一屏只放 1 组 8 个点的大图，其余全是留白。

## 证据与边界
> "data density of a graphic = number of entries in data matrix area of data graphic" —— p.155

边界：密度是分子除以面积，不能为了分子牺牲可读性——点挤在一起就不算「读得出的条目」。这条给的是衡量方式，不是「越密越好」的指令；密度的上限由可辨识度决定（见 `VDQI-18`）。
