---
id: ICON-08
type: rule
stance: constraint
title: 小尺寸的直边压整像素
summary: 直边落在半像素上，导出就发糊
domain: icon
scope: [web]
platform: any
severity: P1
detect: render
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.41 / Ch.3 Drawing at 16 pixels"
    relation: quote
    note: 直边落在半格上会让图标发糊
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
小尺寸图标里，直边要压在整个像素上；跨在像素中间的边，导出后会发虚、发糊。

## 为什么
原书说小图标尤其要把直边保持在网格内，落在中间会让图标发虚，也让图形更难辨认（p.41）。

## 体征
favicon 或任务栏小图标放大看，矩形边框、竖线边缘是两像素宽的浅灰过渡；缩回原尺寸像蒙了一层雾。

## 修复
把直边的坐标从半像素位置挪到整数像素；需要一条细线时，用占满整像素的填充条，而不是骑在像素缝上的描边。

## 正例反例
正例：竖线正好落在整数坐标上，边缘只有一像素。
反例：边框画在半像素位置，导出后左右各一条灰边。

## 证据与边界
> "anything halfway will make the icon appear blurred" —— p.41

边界：这条针对小位图（原书讲的是 16px favicon）；矢量图标在任意缩放下都会抗锯齿，判断标准变成「在目标尺寸下是否发糊」。大尺寸上轻微的亚像素边不算问题。
