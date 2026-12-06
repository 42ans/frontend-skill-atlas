---
id: VDQI-18
type: rule
stance: constraint
title: 数据越多，标记越细
summary: 数据量涨上去，点和线就要缩下来
domain: dataviz
scope: [web]
platform: any
severity: P2
detect: render
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.161 / Ch.8 Data Density and Small Multiples"
    relation: quote
    note: 原书把「数据量增大→标记缩小」写成伴随关系
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
数据量增大时，数据标记必须缩小：散点用更小的点，繁忙的时间序列用更细的线。

## 为什么
标记是「一个观测」的占位。数量一多，同样大小的标记会互相遮住，读者看到的是墨块而不是数据；缩小标记让每个观测仍然可见，密度才落到实处（p.161）。

## 体征
两千个点的散点图，点半径 6px，画面糊成一片；分钟级时间序列用 2px 线宽，峰谷全被吞掉；大屏上把移动端的点尺寸直接放大。

## 修复
标记尺寸随数据量降档：点半径 2–3px（大屏也不超过 4px），线宽 1–1.5px（应用值，非原书）。密度上去了，再靠交互（悬停、放大）解决精确读数。

## 正例反例
正例：5000 个点的散点，点小而均匀，仍能看出分布形状。
反例：5000 个点的散点，点大如纽扣，整片变成实心色块。

## 证据与边界
> "As the volume of data increases, data measures must shrink (smaller dots for scatters, thinner lines for busy time-series)." —— p.161

边界：原文是「伴随数据量」，不是「永远要细」——点少的时候粗一点更清楚。触屏上的点击热区不能跟着缩小，热区与视觉标记可以分开做。
