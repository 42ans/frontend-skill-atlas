---
id: RU-CL-03
type: pattern
stance: suggestion
title: 色阶预先固定，不临时算
summary: 明暗变体要预先定义成固定色阶，不用 lighten()/darken() 现算
domain: color
scope: [web]
platform: web
detect: scanner
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.148 / Define your shades up front"
    relation: quote
    note: 先固定一套色阶供挑选，而非临时生成
modality_check: "p.148 'don't get clever using CSS preprocessor functions like lighten or darken…' —— 原文是劝告（don't get clever），同页下半句 'define a fixed set of shades up front' 与断言一致，断言未升级为禁令（2026-11-13 核）"
  - ref: refactoring-ui
    loc: "p.29"
    relation: quote
    note: 从预先挑好的 8–10 个色阶里选
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

需要某个颜色的深浅变体时，不要用 `lighten` / `darken` 这类预处理器函数临时算，而是预先定义一组固定色阶，工作时直接从里面挑。

## 为什么

原书给的后果很具体：临时生成的结果是 35 个看起来几乎一样的蓝。

## 体征

样式表里出现 `lighten($brand, 8%)`、`color-mix(...)` 之类的就地计算；同一个按钮在三个文件里得到三个相近但不相同的蓝。

## 修复

先在 token 里定死一套档位（如 100–900），业务样式只引用档位变量；确实缺档时补一档进 token，而不是在组件里现算。

## 正例反例

- 正例：`background: var(--blue-600)`、hover 用 `var(--blue-700)`，值全部来自 token 表。
- 反例：组件里写 `background: darken(var(--blue), 6%)`，另一个组件写 8%，于是同一个按钮有两种蓝。

## 证据与边界

> "define a fixed set of shades up front that you can choose from as you work" —— p.148
> "choose from a set of 8-10 shades picked out ahead of time" —— p.29

限定：原书针对的是需要某个颜色的深浅变体这一情形；它没禁止运行时的透明度叠加或主题计算。同一节（p.151）还要求尽量别频繁新增档位，否则等于没有色彩系统。
