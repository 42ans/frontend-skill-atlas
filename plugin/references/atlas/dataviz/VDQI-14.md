---
id: VDQI-14
type: rule
stance: constraint
title: 别给数据加假透视
summary: 斜投影不是丑的问题，是映射不成立的问题
domain: dataviz
scope: [web]
platform: any
severity: P1
detect: render
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.113 / Ch.5 Chartjunk"
    relation: quote
    note: 假透视让许多图形杂乱
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
给数据结构加上假透视，会把许多图形搞得杂乱。

## 为什么
斜投影里，一根柱子的可见高度同时受数值与它在画面中的位置影响——远处的高柱看起来比近处的矮柱短。读者没法用眼睛量出比例（`VDQI-01` 失效），只能猜（p.113）。原书还指出，这种「给几根柱子加点透视」的做法并不能让图形更有吸引力（p.116）。

## 体征
柱子斜着画、有侧面和顶面；饼图做成厚片；3D 效果里远处的柱子更短；坐标平面带有透视网格。

## 修复
回到正交投影：柱状图、饼图、散点图全部平视。想让图「有层次」就用留白、灰阶与大小对比，不用纵深。已经用了 3D 的图表库，把 `view3D` 之类关掉。

## 正例反例
正例：平面柱状图，柱子只有正面的高度。
反例：斜投影柱状图，前三根挨着看，第四根在远处，比例全乱。

## 证据与边界
> "The addition of a fake perspective to the data structure clutters many graphics." —— p.113

边界：真实三维数据（x、y、z 三个量）可以用三维展示，那时把三个维度压成两个才是失真。这条针对的是「数据只有一两个维度，却硬加透视」。
