---
id: ICON-03
type: rule
stance: suggestion
title: 不规则形可以占满整格
summary: 星形、心形可满格，圆形可越出参考框
domain: icon
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.72 / Ch.5 Drawing for balance and consistency"
    relation: quote
    note: 圆越出参考框、不规则形可占满整格
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
轮廓不规则的图标（星形、心形这类）可以占满整格，圆形可以越出方形参考框，十字介于两者之间。

## 为什么
原书按视觉重量给形状排序：方形最小、圆越框、不规则形满格、十字居中（p.72）。外轮廓越不规则、越空，越需要更大的外接范围，看起来才和方形一样重。

## 体征
星形、心形被压到和方形一样大，尖端四周留出一大圈空白；整排看过去它们明显比方形轻。

## 修复
把不规则形放大到贴住画布边缘（允许顶格），圆形放大到越过方形参考框；只有方形留在参考框内。

## 正例反例
正例：星形的尖端顶到画布边，圆形的直径大于方形边长，三者并排重量相当。
反例：所有形状统一装进同一个外接框，星形看起来又小又碎。

## 证据与边界
> "irregular shapes like the star and heart are allowed to take the entire space" —— p.72
> "The circle then overlaps this guide" —— p.72

边界：原书用的是 allowed（允许），不是要求——形状本身不需要撑满时，留白也成立。这条针对图形类图标；有明确外框的符号按 ICON-02 的方形规则走。
