---
id: ICON-01
type: rule
stance: constraint
title: 32px 画布里方形取 24px
summary: 32px 画布上方框取 24px，四周留 4px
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
    note: 原书给出 32px 画布上 75–80%、24px 与 4px 边距
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
在 32px 画布上，方形图标的外接框取 24px（画布的 75–80%，取偶数），四周留 4px 内边距。

## 为什么
原书担心的是「知道尺寸之后很自然会把整个画布填满」：要让人一眼区分每个图标，它们得有不同的外轮廓，也就有不同的视觉大小（p.72）。方形先定小，其他形状再围绕这个参考框按视觉重量调。

## 体征
方形图标四边几乎贴到画布边缘，与旁边的圆形、星形并排时明显又大又重，整排图标不像同一个重量级。

## 修复
把方形图标的外接框从 32px 画布缩到 24px，四周各留 4px 空白；其他形状不要跟着统一缩到 24px，按各自视觉重量围绕这个框定大小（见 ICON-02）。

## 正例反例
正例：32px 画布里方形 24px 见方，四边各留 4px。
反例：方形描边直接画在 0–32px 的画布边上，和圆并排时大一圈。

## 证据与边界
> "If the canvas size is 32px, sticking to a rough guideline of making a square 75&ndash;80% (whichever gives a even number)" —— p.72
> "will make it 24px, and give us an inner margin of 4px" —— p.72

边界：原书自称这是 rough guideline（大致准则），前提是「已知图标尺寸」。平台自带的图标规格优先于这条；比例在 75–80% 之间取，取偶数是为了落格。
