---
id: VDQI-01
type: rule
stance: constraint
title: 画出来的尺寸要跟数值成正比
summary: 图上量出的物理尺寸与数值不成比例，就是失真
domain: dataviz
scope: [web]
platform: any
severity: P1
detect: render
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.53 / Ch.2 Graphical Integrity"
    relation: quote
    note: Tufte 把「按物理尺寸量」定为判断失真的基准
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
图形表面上量出来的物理尺寸，应与它所代表的数值成正比。

## 为什么
原书把「在图形表面上物理地量」当作判断基准（p.53）：不是看设计者声称画了什么，而是量屏幕上实际有多长、多大。量出来的比例与数值比例不一致，这图就在骗人。

## 体征
相邻两根柱子的数值是 1 比 1.1，柱高却是 1 比 2；两个圆的数值 2 倍，半径却做了 4 倍（面积变成 16 倍）。轴上的刻度本身等距，但柱子、圆、图标的尺寸不是按同一比例放大。

## 修复
挑编码用的那个量（长度、面积、半径），按数值直接换算：条形图只用长度，面积图把面积做成数值的比例（半径取平方根——应用值，非原书）。改完在屏幕上量一对柱子的高度比，应当等于它们的数值比。

## 正例反例
正例：A 组 120、B 组 60，柱子高度正好 2 比 1。
反例：数值差 3 倍，图中圆面积看着差 2 倍、直径差 6 倍。

## 证据与边界
> "as physically measured on the surface of the graphic itself, should be directly proportional to the numerical quantities represented" —— p.53

边界：这条管的是「编码尺寸与数值」的关系，不管装饰（页边、标签）。原书对这类误差另有量化（lie factor），本条只给判据：量一遍，比例对不对。斜投影的 3D 图没法用这条量——它不是「尺寸不对」，是整个映射都不成立，见 `VDQI-14`。
