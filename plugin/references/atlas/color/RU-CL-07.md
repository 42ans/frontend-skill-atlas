---
id: RU-CL-07
type: technique
stance: suggestion
title: 灰的冷暖靠掺一点饱和
summary: 想偏冷掺蓝，想偏暖掺黄或橙，明度不动
domain: color
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.159 / Greys"
    relation: quote
    note: 冷暖不是换一个颜色，而是给现有的灰加一点饱和，明度保持不变
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

想让灰偏冷，就往里掺一点蓝；想偏暖，掺一点黄或橙——明度不动，只加少量饱和。

## 为什么

原话把灰当成可调的中性色：冷暖来自掺入的色相，而不是另选一个颜色。所以整屏基调可以由灰阶本身承担，不必靠彩色背景。

## 体征

灰阶是纯 `#888` 一类无彩色，页面读起来像没调过的框架；浅灰底偏青、卡片灰偏粉，两者并排时脏；深色界面里所有灰都是同一个色相。

## 修复

在灰阶定义处统一掺一点色相（例如每档灰都混入 2–5% 的蓝），明度不动；整屏所有灰来自同一套带色相的值，别一处冷一处暖。（掺入比例为应用值，非原书）

## 正例反例

正例：`--gray-100: hsl(210 20% 96%)` 到 `--gray-900: hsl(210 20% 12%)`，同一色相贯穿。
反例：底色用纯灰、卡片用带紫的灰、边框又是中性灰，三层灰互相打架。

## 证据与边界

> "If you want your greys to feel cool, saturate them with a bit of blue" —— p.159

边界：讲的是灰阶本身，不涉及品牌色与强调色。掺多少没有数值，只能靠看——所以它是建议，不是可脚本化的门槛。
