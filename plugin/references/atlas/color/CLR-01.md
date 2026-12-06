---
id: CLR-01
type: technique
stance: suggestion
title: 隔行底色要低饱和、明度接近
summary: 隔行底色用一对低饱和、明度相近的色，其中一种是页面底色
domain: color
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: designing-interfaces
    loc: "p.249 / 两种条带色要低饱和、明度接近"
    relation: quote
    note: 条带的两种底色要安静、低饱和，明度相近但不能完全相同
  - ref: designing-interfaces
    loc: "p.248"
    relation: quote
    note: 两种相近的浅色交替铺表格行背景
  - ref: designing-interfaces
    loc: "p.249"
    relation: paraphrase
    note: 隔行收益只出现在行多、列间距大的较大表格
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

隔行底色要选一对低饱和、明度相近而不相同的色，其中一种用页面底色。

## 为什么

作者要的是“安静”：条带只负责把相邻行分开，不该自己成为图案。明度接近，两种色才像同一族；明度不完全相等，行才分得开。

## 体征

- 斑马纹看起来像棋盘，两种条带一深一浅差得很远。
- 条带比行里的文字更抢眼，滚动时先看到色块。
- 表头、条带、卡片三层底色互相打架，页面显得脏。

## 修复

把页面底色直接用作其中一种条带色；另一种取同一色相，只把明度挪一点（约 2–4%），饱和压在低区间，整张表的条带都来自这两个值（应用值，非原书）。

## 正例反例

正例：`--bg: hsl(220 10% 99%)` 与 `--row-alt: hsl(220 12% 96%)`，同色相、明度只差一点。
反例：白底配高饱和浅蓝条带，或一深一浅两档灰，行与行跳成棋盘。

## 证据与边界

> "Pick a pair of quiet, low-saturation colors that are similar in value but not identical." —— p.249
> "Use two similar shades to alternately color the backgrounds of the table rows." —— p.248

边界：讲的是大面积交替条带，不涉及强调色与语义色；饱和度与明度差都没给数值，只能看着调。

另见 designing-interfaces p.249：隔行设色的查表收益只在行多、列间距大的较大表格上出现，小表不必强行加条带。
