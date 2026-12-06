---
id: RU-CL-13
type: technique
stance: suggestion
title: 换明暗的另一条路是转色相
summary: 改明暗除了调亮度，还可以旋转色相
domain: color
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.155"
    relation: quote
    note: 转色相也能改变颜色的明暗
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
改变一个颜色的明暗，除了调亮度，还有另一条路：旋转它的色相。

## 为什么
原书未展开；笔记只记了这个手法本身。

## 体征
一组蓝色阶梯只改了 L：最亮那支发白、发灰，跟最暗那支不像一家人；换到页面上，浅蓝按钮像被稀释过。

## 修复
把「只拉亮度」改成「亮度之外把色相往暖或冷转一点（应用值，非原书：10–20 度）」，让亮的那支略偏暖、暗的那支略偏冷，饱和不掉。

## 正例反例
正例：同一套青绿的亮暗两端带一点色相偏移，仍读得出是一族；反例：把 #2563eb 的亮度直接拉到接近白，得到一支灰蓝。

## 证据与边界
> "another way you can change the brightness of a color is by rotating its hue" —— p.155

边界：原文只说这是「另一种方式」，没说它更好。品牌色、需要精确复现的场合不要转色相；转多少度原书没给数。
