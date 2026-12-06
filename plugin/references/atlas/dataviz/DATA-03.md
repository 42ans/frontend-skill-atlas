---
id: DATA-03
type: rule
stance: constraint
title: 非零基线要讲明
summary: 缩放纵轴可以，但要让受众知道你缩了
domain: dataviz
scope: [web]
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.68 / Ch.2 Choosing an Effective Visual"
    relation: quote
    note: 折线可非零基线，但必须让受众知情
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
折线用非零基线时，要让受众知道你缩放了坐标轴，不能让他们以为看到的是从零起的变化幅度。

## 为什么
原书：折线可以接受非零基线，但仍要谨慎——说明你用了非零基线，并把上下文考虑进去，免得过度放大、让微小的变化或差异显得显著（p.68）。

## 体征
纵轴截在 3.9%–4.1% 的趋势图，没有任何缩放提示：两条几乎重合的线看起来一条在暴涨；图上没有起点标注、没有断轴标记、标题里也没写区间。

## 修复
三选一：保留纵轴但把起点值标在刻度上；加断轴标记；在标题或副标题里写明区间（例如「纵轴 3%–4%」）。不要用截断轴讲「暴涨」，除非在原始量级上涨幅也成立。

## 正例反例
正例：纵轴 3%–4%，标题写「留存率从 3.2% 升到 4.0%」。
反例：纵轴 3.9%–4.1%，标题写「留存率大幅提升」，没有任何缩放提示。

## 证据与边界
> "make it clear to your audience that you are using a nonzero baseline" —— p.68

边界：原书没有规定用什么形式告知——起点标签、断轴、标题说明都算 make it clear。它同时提醒 take context into account，所以「是否过度放大」要靠人判断，脚本判不了。
