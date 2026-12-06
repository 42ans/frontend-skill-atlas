---
id: RU-CL-04
type: technique
stance: suggestion
title: 明度越偏 50%，饱和度越要加
summary: HSL 里亮度远离 50% 越远，越要提高饱和度，否则两端发灰
domain: color
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.152 / Don’t let lightness kill your saturation"
    relation: quote
    note: 亮度离 50% 越远，饱和度影响越弱
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

在 HSL 里，亮度离 50% 越远，越需要提高饱和度；不这么做，同一色的最浅档与最深档就会看起来被冲淡了。

## 为什么

原书：同一饱和度在 50% 亮度处最鲜艳，靠近 0% 或 100% 时饱和度的影响力被削弱，所以要按偏离程度补回来。

## 体征

同一色系的 9 档里，500 档干净，100 与 900 两端却像掺了灰的脏色；把两端当大块底色用时，整页显得闷。

## 修复

以 500 档为基准，往 100 与 900 走时逐档抬高 S（如 500 取 70%、两端取 90%，这两个百分比为应用值，非原书）；S 已经到 100% 还不够时，改为把色相朝最近的亮色相轻轻偏一点（原书限 20–30° 以内，见 p.157）。

## 正例反例

- 正例：500 = `hsl(220, 70%, 50%)`，900 = `hsl(220, 88%, 22%)`，深档仍然有颜色。
- 反例：9 档全部写 `hsl(220, 70%, L)`，两端掉成灰蓝，深色卡片显得脏。

## 证据与边界

> "you need to increase the saturation as the lightness gets further away from 50%" —— p.152

限定：原书说这个差别很微妙，颜色被用到大面积时才明显（p.153）；它也没给每档该加多少的具体数。这条只管饱和度补偿，色相旋转是另一条路（p.155–157）。
