---
id: VDQI-09
type: rule
stance: constraint
title: 每一笔墨都要有理由
summary: 说不出为什么存在的笔触，就可以直接删掉
domain: dataviz
scope: [web]
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.91 / Ch.4 Data-Ink and Graphical Redesign"
    relation: quote
    note: 原书把删墨的门槛定成「有理由」，不是「好看」
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
图上每一处墨水都需要一个存在的理由；说不出理由的笔触，就可以删掉。

## 为什么
这是原书对「删什么」给出的可操作判据（p.91）：不靠审美争论，而是逐个元素问它带来了什么信息。理由是「更准确」「更好读」「必要对照」才留；「一直这么做」「模板自带」「看起来更专业」都不是理由。

## 体征
配色是图表库的默认主题；网格、刻度、轴标签三重冗余；图例与直接标注重复；阴影、圆角、渐变是「风格」而非编码；边框把图框成一个盒子。

## 修复
按元素列一遍：轴、网格、刻线、边框、背景、图例、标题、注释、数据点。对每一项写下它提供的信息；写不出的删掉。删完如果图还读得懂，就永久删掉，别留成「设计选项」。

## 正例反例
正例：只留一根零线、轴端极值标注，其余刻度删掉（见 `VDQI-12`）。
反例：每个刻度都有小刻度线、网格、标签，三个元素说的是同一件事。

## 证据与边界
> "Every bit of ink on a graphic requires a reason." —— p.91

边界：理由可以是「便于对齐读数」「标明单位」，不限于「数据本身」——原书的要求是**有**理由，不是「理由必须是数据」。删到只剩数据点往往不可读，那种「极简」不是这条的目的。
