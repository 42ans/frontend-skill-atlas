---
id: RU-SP-04
type: rule
stance: constraint
title: 尺度里任意两档至少差 25%
summary: 间距尺度相邻两档的差距不得小于约 25%
domain: space
scope: [web]
platform: any
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.72 / Ch.3 Layout and Spacing"
    relation: quote
    note: 原书用约 25% 作为相邻值的最小差距
  - ref: refactoring-ui
    loc: "p.71"
    relation: quote
    note: 尺度要有用，必须考虑相邻值之间的相对差异
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
尺度里任意两个值之间的差距，都不应小于约 25%。

## 为什么
原书的算法是：小尺度上 12px 到 16px 是 33% 的增幅，看得出来；大尺度上 500px 到 520px 只有 4%，基本不可感知（p.71）。差距太小的两档等于没有分档。

## 体征
尺度表里同时存在 12px 和 14px、16px 和 18px；实际取值时这两档肉眼分不出来，最后随手挑一个，系统形同虚设。

## 修复
把尺度表按顺序算一遍相邻比值：比值小于 1.25 的两档合并（12/14 只留 12，16/18 只留 16）；1.25 是应用值——把原书的 about 25% 落成可判定的阈值，非原书。可以写成一条脚本检查：对排序后的 token 列表逐对断言 v[i+1] / v[i] >= 1.25。

## 正例反例
正例：4 / 8 / 16 / 24 / 32 / 48 / 64。
反例：12 / 14 / 16 / 20 / 24 / 28。

## 证据与边界
> "make sure no two values in your scale are ever closer than about 25%" —— p.72
> "For a system to be truly useful, it needs to take into consideration the relative difference between adjacent values." —— p.71

原书用的词是 about 25%，是近似阈值，不是硬门槛。原书讲的对象是间距与尺寸系统；字号阶梯是另一套系统（原书在 p.29 单独讲），本条的 25% 不宜直接搬过去。
