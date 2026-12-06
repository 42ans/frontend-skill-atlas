---
id: DATA-16
type: technique
stance: suggestion
title: 去掉图表边框与底纹
summary: 边框与底纹是工具默认值，可以整个删掉
domain: dataviz
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.94 / Ch.3 Clutter Is Your Enemy!"
    relation: quote
    note: 闭合原则：去掉边框与底纹仍是整体
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
除数据本身之外，图表的边框和背景底纹是绘图工具的默认值，可以整个删掉；删掉后读者仍会把图读成一个整体。

## 为什么
原书：图表边框和背景填充是绘图软件的默认设置；闭合原则说明它们并不必要——去掉之后，图仍然作为一个完整的整体被感知，数据反而更突出（p.94）。

## 体征
图表外面一圈深色矩形边框，绘图区有浅灰或蓝底填充；边框与底纹把图切成内外两层，数据线反而在中间显得弱。

## 修复
关掉绘图区边框（`grid.borderWidth: 0`）与背景填充（`grid.backgroundColor: transparent`），让图表和页面同色；需要区分区块时，用留白而不是加框。表格同理：边框做浅灰或去掉（p.57）。

## 正例反例
正例：无边框、白底绘图区，数据线与标签直接落在页面上。
反例：深灰边框加浅蓝底纹，数据像被框在一个盒子里，先看到的是盒子。

## 证据与边界
> "we can remove them and our graph still appears as a cohesive entity" —— p.94

边界：原书针对的是绘图工具默认加的边框与背景填充，不是「所有分隔都不要」——表格的浅色边框仍被用来提升可读性（p.57），页面区块的边界也可以靠留白维持。删掉之后要检查图是否还读得成一个整体，尤其是多图并排时。
