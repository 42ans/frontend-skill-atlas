---
id: BDV-02
type: principle
stance: suggestion
title: 零基线是稳妥默许，不是已证实的定律
summary: 有研究显示非零起点未必造成知觉偏差
domain: dataviz
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.85 / Part II Chart Types"
    relation: quote
    note: 新兴研究对零基线持保留态度
review: unreviewed
status: draft
conflicts:
  - storytelling-with-data（p.66、p.68）：把「条形图必须有零基线」写成规则；better-data-visualizations（p.85）说新兴研究显示非零起点未必造成感知偏差。情境：要放大同类差异 vs 要严格可比，不裁决；作者本人仍偏好从零。
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
把零基线当成已被证实的知觉定律是不准确的：有新兴研究显示，条形图从非零起点开始，未必会让读者对数据的感知产生偏差。

## 为什么
原书没把它写成规则，而是写了证据状态：这个方向出现了新兴研究，提示非零起点也许并不造成感知偏差（p.85）。作者随后仍说自己偏好从零起——这是**谨慎的默许**，不是定律。证据未定，所以标 `suggestion`。

## 体征
两种相反做法都声称有依据：一律截断到有数据的区间，或连 1% 的差异也从零画、看不出任何差别。争论时双方都能说「书里这么讲」。

## 修复
按「要让读者比较什么」定：要严格可比（对外发布、同一批图横向对照）就从零；要看清同类内部细微差异时截断，**在轴上标出断口范围**，并在标题或注释写明「轴自 40 起」。不要用未标注的截断。

## 正例反例
正例：同一份数据两版——发布版从零，讨论版截断且标题写明轴的范围。
反例：截断轴又不加标注，配一句「增长三倍」，差异其实来自轴的下限。

## 证据与边界
> "There is emerging research in this area that suggests that perhaps starting bar charts at something other than zero does not bias our perception of the data." —— p.85

边界：不推翻 `DATA-01`，也**不裁决**冲突——它只说零基线是有争议的默认值，不是已证实的定律。「按比较目的选、截断必须标注」是**我们的推断，原书未说**。别把「研究显示」读成「研究证明」：原书用的是 suggests / perhaps。
