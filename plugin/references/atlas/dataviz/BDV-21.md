---
id: BDV-21
type: rule
stance: constraint
title: 饼图最多四片
summary: 五片已经过多，再多就读不懂
domain: dataviz
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.307 / Part III 设计与重设计"
    relation: quote
    note: 切片数量上限
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
饼图的切片最多四片。五片已经过多，再多读者就读不懂了。

## 为什么
书的措辞直接：尤其要避免切片太多的饼图——五片已经太多，再多就无法理解（p.307）。角度比较的精度本来就低，切片一多，相邻扇形看起来差不多的两块无法区分，读者只能靠标注去读，那饼图就退化成了标签列表。

## 体征
八片饼图里有两块「差不多大」；图例列了五行以上；最小那片薄得点不中。

## 修复
超过四类就把小类合并为「其他」，或直接改横向条形图（长度编码，类别数量不设限）。

## 正例反例
正例：四片饼 + 一片「其他 3 项」。
反例：九片饼图配九行图例。

## 证据与边界
> "Especially avoid pie charts that show too many slices. Five is already too many—more becomes incomprehensible." —— p.307

边界：四片是这本书的经验线，不是数学定理；单片占比极高（如 92%）的两片饼仍然好读——判据是「相邻切片是否还需要靠标注分辨」。
