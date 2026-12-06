---
id: BDV-01
type: technique
stance: suggestion
title: 类别排序服从论证目标
summary: 要人先看哪一类，就把它放在轴的一端
domain: dataviz
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.84 / Part II Chart Types"
    relation: quote
    note: 按论证重点决定类别排序
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
条形图的类别顺序不必按数值排。当你要就某一个国家或某一组国家做论证时，可以把它们排到图的一端。

## 为什么
原书讨论类别排序时给的不是「按值降序」这条通则，而是「按你要讲的话排」：作者举例说，如果他要论证的是某个或某组国家的人口水平，他会把排序做成让这些国家落在图的一端（p.84）。原书没有说排序应当总是服从论证——它只是在数值排序之外给出了这个选项。

## 体征
所有类别图一律按数值降序，要强调的那一类被夹在中间，读图的人得先自己找到它。多见于「Top N」模板直接套到每一个数据集上。

## 修复
先写一句这张图要论证什么，再把对应的那一类移到轴的最上端或最下端。没有明确论证重点时，仍用数值排序（那是读者自己找最大最小最省力的顺序）。

## 正例反例
正例：论证「A 国的入学率为何偏低」时，A 国排在条形图最上端，其余按值降序。
反例：同一份数据套用默认降序，A 国落在第 23 位，读者要点着找。

## 证据与边界
> "I might sort the data so that the country or countries of interest are at one end of the graph." —— p.84

边界：管的是**类别轴（条形/柱形）的排序**，不是时间轴——时间序列仍按时间排。原书给的是作者自己的做法，不是一条通则，所以这里写 `suggestion` 而不是 `constraint`。「没有论证重点时仍用数值排序」是**我们的推断，原书未说**。与 `storytelling-with-data` 的关系：SWD 没给类别排序的判据，本条补的是它没说的那一块，不构成冲突。
