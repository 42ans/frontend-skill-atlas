---
id: BDV-18
type: rule
stance: constraint
title: 地图连续量用单色阶
summary: 发散色阶只在「中点两边比」时成立
domain: dataviz
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.235 / Part III 设计与重设计"
    relation: quote
    note: 除中点比较外，用浅到深的单色阶
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
地图上的连续量用浅到深的单色阶。只有需要比较中点上下两侧时（如人均 GDP 高于/低于平均值），发散色阶才成立。

## 为什么
书的判断是：除非我们在比较某个中点数值（比如平均 GDP）上下的人均 GDP，否则发散色阶是个坏选择——应当遵循「浅色到深色」这个简单标准（p.235）。发散色阶天生暗示「两个方向、一个中心」，用在单调递增的量上会给读者一个不存在的分界。

## 体征
人口密度图用红蓝发散色；读者以为地图有一道分界线；中点选的是任意值而不是有意义的参照。

## 修复
单调量（人口、密度、销量）用单色阶；只在有明确中点（均值、零、目标线）时用发散色阶，并在图例标出中点。

## 正例反例
正例：人口密度单色阶，浅黄到深红。
反例：同一份数据用红-白-蓝发散色阶，中心取中位数。

## 证据与边界
> "Unless we are comparing per capita GDP above and below some midpoint number, such as the average GDP, the diverging color palette is a bad choice. Instead, we should follow what has become a simple standard of lighter colors to darker colors." —— p.235

边界：这条针对**色阶选择**，与 `BDV-10`（热图统一 vs 逐列色阶）是两个维度——先决定色阶类型（单色/发散），再决定归一化范围。
