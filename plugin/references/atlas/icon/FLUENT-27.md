---
id: FLUENT-27
type: pattern
stance: suggestion
title: 选中态用填充图标区分
summary: 填充主题留给选中，别拿来当装饰
domain: icon
scope: [web]
platform: fluent
detect: render
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Iconography / Themes"
    relation: quote
    note: 填充主题承担「被选中」这个语义
    clause: "Iconography / Themes"
    url: "https://fluent2.microsoft.design/iconography/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

填充（filled）主题的图标用于突出选中状态。

## 为什么

原文把 filled theme 与 highlighting selected states 直接绑定，没有解释原因，也没有规定未选中时用哪种主题。

## 体征

导航里选中项和未选中项长得一样，只有文字加粗；或者反过来，每个条目都用了填充图标，选中态只能靠背景色找；同一个图标在不同页面有时填充、有时描边，含义漂移。

## 修复

把「填充 = 选中」固定成一条语义：选中项换 filled 版本，其余保持常规主题（未选中用描边主题是我们的推断，原书未说）。填充分布要能一眼扫出来，别让它在未选中项上出现。

## 正例反例

正例：左侧导航选中项是填充的房子图标，其余是描边的房子。反例：所有导航项都用填充图标，选中只靠一条 2px 竖线。

## 证据与边界

> "Filled theme icons are used for highlighting selected states" —— Iconography / Themes

边界：原文只说填充主题用于突出选中，既没说未选中必须用描边，也没说填充不能用于别的语义——把「填充 = 选中」当专属约定是我们的推断。它也没有涉及图标与背景的对比要求，选中态是否一眼可辨另见 AF4-01。品牌插画、应用图标不在这套主题体系内。
