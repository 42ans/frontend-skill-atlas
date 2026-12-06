---
id: ICON-02
type: rule
stance: constraint
title: 方形要画得最小
summary: 同一套里，方形要画成最小的那个形状
domain: icon
scope: [web]
platform: any
severity: P1
detect: render
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.72 / Ch.5 Drawing for balance and consistency"
    relation: quote
    note: 方形是同一套里要最小的形状
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
同一套图标里，方形要画成所有形状中最小的一个；不能因为画布是方的，就把方形填满。

## 为什么
原书说：一旦知道图标尺寸，人很容易把整个区域填满；但要让人区分每个图标，它们需要不同的外轮廓，因而有不同的视觉大小（p.72）。方形与圆、星同大时，会显得最大。

## 体征
方形图标是整排里视觉上最大、最重的一个；圆形画得比方还小，星形缩在角落。

## 修复
先把方形缩到整套里最小的外接尺寸，再按各形状的视觉重量把圆、星、十字逐个调大；不要用统一外框去裁所有形状。

## 正例反例
正例：方形明显小于同排的圆和星，并排看过去一样重。
反例：所有图标都画进同样大小的方框，方形显得比圆形大一圈。

## 证据与边界
> "Of all these shapes, the square needs to be the smallest." —— p.72

边界：「最小」是同一套图标内部的相对关系，不是绝对值；换画布尺寸时保持这个关系。原书没给圆、星的具体比例，只在下一句说圆越出参考框、不规则形可以满格。
