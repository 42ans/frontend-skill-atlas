---
id: ICON-05
type: technique
stance: suggestion
title: 尖角走奇数网格
summary: 尖角压在网格线上会发钝，奇数网格只占一像素
domain: icon
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.71 / Ch.5 Sizing"
    relation: quote
    note: 奇数网格让尖端只占一个像素
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
尖角图标压在偶数网格线上时，抗锯齿会把它渲染成两个像素而发钝；换成奇数网格，尖端落在像素中心，只占一个像素。

## 为什么
原书说这取决于抗锯齿的工作方式：点落在网格线上就分给两个像素，落在像素中心就只用一个，不再发钝（p.71）。

## 体征
小尺寸的箭头、三角、尖角符号放大看，尖端是两像素宽的灰边；缩回原尺寸后像被磨圆了，同套里奇数网格的版本反而更利。

## 修复
把尖角图标的画布改成奇数边长，原书用的是 15px（15×15），或把尖端坐标挪到像素中心，让尖端只覆盖一个像素。

## 正例反例
正例：箭头尖端只压一个像素，缩小后仍然尖。
反例：尖端正好落在格子线上，显示成两像素的圆头。

## 证据与边界
> "the point falls in the centre of a pixel, so it only uses one pixel and the point no longer looks blunt" —— p.71
> "Compare it with the same arrow on an odd-numbered grid at 15&times;15px." —— p.71

边界：原书明确这是「没有平台规格时」的可选做法，并说想要圆润尖端时，钝一点反而是对的（p.71）——不是一律换奇数网格。32px 以上通常不需要这一招。
