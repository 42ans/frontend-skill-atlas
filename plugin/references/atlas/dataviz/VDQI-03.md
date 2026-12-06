---
id: VDQI-03
type: rule
stance: constraint
title: 面积编码不能同时改宽高
summary: 数值翻倍就放大面积，不是把宽和高各放大一倍
domain: dataviz
scope: [web]
platform: any
severity: P1
detect: render
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.67 / Ch.2 Graphical Integrity"
    relation: quote
    note: 用面积示量却按一维数据同时改两个维度，原书称之为初级错误
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
用面积表示一维数据时，随数值同时改动宽和高两个维度，是把面积读错的初级错误。

## 为什么
面积是二维的：宽和高各乘 k，面积乘 k²。数值只翻一倍、面积却翻四倍，读者读到的量级被平方放大。原书把它叫「初级错误」，因为它太常见——地图上的圆、图标大小、气泡图里都会犯（p.67）。

## 体征
气泡图里数值 2 倍、半径 2 倍（面积 4 倍）；地图上的圆按数值直接设 `r`；方块图标把 `width` 和 `height` 一起按数值乘。

## 修复
让**面积**与数值成正比：半径取数值的平方根再乘系数（`r = k * Math.sqrt(v)`——应用值，非原书）。有现成阈值时用面积比逐对验证：数值比 4 比 1，面积比也该是 4 比 1。

## 正例反例
正例：气泡图里数值 4 倍的气泡，半径 2 倍。
反例：数值 4 倍的气泡，半径也 4 倍，看着像 16 倍。

## 证据与边界
> "make the elementary mistake of varying both dimensions simultaneously in response to changes in one-dimensional data" —— p.67

边界：如果数据本身就是二维的（宽与高各有含义），同时改两个维度不是错误——那是两个变量。这条只针对「一维数据用面积编码」。同理，雷达图、堆叠面积这类面积会互相影响的图，不适用逐对面积校准，见 `VDQI-02`。
