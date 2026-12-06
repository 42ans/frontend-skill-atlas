---
id: VDQI-12
type: technique
stance: suggestion
title: 轴端直接标数据极值
summary: 范围框两端写真实的最大最小值，比整数刻度省两处墨
domain: dataviz
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.143 / Ch.7 Multifunctioning Graphical Elements"
    relation: quote
    note: 用极值标注的范围框，比用整数标注的范围框少两处非数据墨
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
轴两端改用数据真实极值来标注的范围框，比用整数刻度标注的范围框少两处作刻度的非数据墨。

## 为什么
整数刻度往往落在数据范围之外，于是框线要延长出去，刻线还得另画两道；把极值直接写在框角，框线的端点本身就是刻度（p.143）。同一笔墨，既当边框又当标注，这是原书反复主张的多功能用法。

## 体征
轴上是 0 / 25 / 50 / 75 / 100 这类圆整数，数据却在 12–87 之间，框线两头各空一截；另外还画了 4–5 道刻线，标着同样的数。

## 修复
不用整数轴域，直接用 `min`/`max` 的实测值当轴端标签，把这两处数字标在框的端点；中间的整数刻度按需保留 1–2 道。刻度数字不重复标第二遍。

## 正例反例
正例：框角写着 12.4 与 87.1，中间只留一道 50。
反例：轴域 0–100，两端各空一截，还画了五道刻线。

## 证据与边界
> "two tick-marks less of non-data-ink, the range-frame with range-labels is superior to the range-frame with round number labels" —— p.143

边界：适合连续量、观测值本身有意义的场景。时间轴、分类轴用不了——日期与类别没有「极值」这一说。极值数字太长（带很多小数）时，四舍五入到能区分的位数，别把轴端写成数据表。
