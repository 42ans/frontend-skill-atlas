---
id: VDQI-11
type: technique
stance: suggestion
title: 框线只到数据的实测边界
summary: 外框停在最大最小值上，别画到取整刻度
domain: dataviz
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.125 / Ch.6 Data-Ink Maximization"
    relation: quote
    note: range-frame：框线延伸到数据的实测极限
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
框线应当只延伸到数据的实测极限，而不画到取整的刻度上。

## 为什么
画到 0 或 100 这样的整数刻度，意味着框线有一截停在没有数据的地方——那截墨不承载信息。停在实测极值上，框线的每一个位置都对应一个真实观测（p.125）；轴终点因此同时是数据终点。

## 体征
纵轴从 0 到 100，数据只到 87，框线仍画到 100，顶部空着一截；横轴按整年取整，最后一个观测只到 10 月；框线四个角与刻度强绑定，数据永远进不了框角。

## 修复
把轴域设成数据的 min/max（`domain: [min(data), max(data)]`——应用值，非原书），框线跟着轴域走；刻度仍可以按整数标注，但要标在数据范围内的整数上。

## 正例反例
正例：数据 12.4–87.1，轴域就是 12.4–87.1，框线贴住两端。
反例：轴域 0–100，数据只到 87，框顶空着 13% 的墨。

## 证据与边界
> "The frame lines should extend only to the measured limits of the data" —— p.125

边界：轴域贴住极值会让最大值的柱子顶到框边，需要留一点呼吸（应用值，非原书）。分类轴不适用——类别没有「实测极值」，只能按类别数排。
