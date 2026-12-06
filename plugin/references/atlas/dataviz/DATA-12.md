---
id: DATA-12
type: rule
stance: suggestion
title: 多量纲用表格
summary: 多单位、各看各行时用表，读表走语言通道
domain: dataviz
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.56 / Ch.2 Choosing an Effective Visual"
    relation: quote
    note: 表走语言系统，适合混合受众逐行读
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
要比较多个不同度量单位、或让混合受众各自找自己那一行时，用表格；表格走语言通道，是被逐行逐列读的。

## 为什么
原书：表与图作用于不同的加工系统——表走语言系统，人是「读」表的，通常用手指横向读行、纵向读列来比较；因此它适合混合受众各找自己关心的那一行，也适合同时呈现多种度量单位（p.56）。

## 体征
一张折线图里塞了收入、人数、满意度三种量纲，纵轴不知道该标哪个；或者受众是十几个部门、每个部门只想看自己那行，却被塞进一张聚合图。

## 修复
多量纲、多受众、需要精确查数时改用表格：行是对象，列是度量，每列标单位。表格设计退到背景——边框做浅灰或去掉，数据本身最突出（p.57）。只讲一个结论时再换回图。

## 正例反例
正例：区域 × 收入/人数/满意度的表格，单位写在列标题里。
反例：把三种量纲画在同一张折线图上，三条线各用各的轴。

## 证据与边界
> "Tables interact with our verbal system, which means that we read them." —— p.56

边界：原书同时说，现场演示里用表格 rarely a good idea——观众读表时你就失去了他们的耳朵（p.56）。所以本条是「按任务选表」，不是「表优于图」。热图是表格的特例：保留表格的细节，同时用颜色给出视觉线索（p.58）。
