---
id: VDQI-20
type: technique
stance: suggestion
title: 图可以缩到一半还读得清
summary: 面积减半，可读性几乎不受损——空出来的地方给别的数据
domain: dataviz
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.162 / Ch.8 Data Density and Small Multiples"
    relation: quote
    note: 原书判断：面积缩一半几乎不损失可读性
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
许多数据图形的面积可以缩到目前发布尺寸的一半，而可读性几乎没有损失。

## 为什么
图里大部分面积并不承载「精确读值」，它承载的是形状、趋势与比较——这些在缩小时保留得比想象中好。原书的判断是缩到一半只损失极少可读性（p.162），腾出来的版面可以再放一张图。

## 体征
仪表盘里每张图都占满一屏；同一份数据在手机与桌面用同样大小；把图缩到 70% 依然能读出趋势，但没人试过。

## 修复
按 50% 面积（线性尺寸约 70%）缩一版，和原图并排看：趋势、极值、排序仍读得出来，就采用小的。缩到读不清再回退一档，别一上来就放大。

## 正例反例
正例：把 4 张大图缩成 4 张小图，一屏放完，比较反而更容易。
反例：一张图占满首屏，读者要滚动才能和另一张对照。

## 证据与边界
> "Many data graphics can be reduced in area to half their currently published size with virtually no loss in legibility" —— p.162

边界：原文说的是「许多」（many），不是全部。需要逐点精确读值的图（例如数据表式的图、密集的坐标网格）缩小后可能失去可读性，这类图按 `VDQI-17` 的密度算一算再决定。
