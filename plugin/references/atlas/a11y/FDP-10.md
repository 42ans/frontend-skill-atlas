---
id: FDP-10
type: rule
stance: constraint
title: 多控件成组必须用 fieldset
summary: 组要用 legend 说明，而不是靠视觉摆放
domain: a11y
scope: []
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.87 / Form Design Patterns"
    relation: quote
    note: 多个控件构成一组时用 fieldset 包裹
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
多个控件构成一组（单选组、复选组、地址块）时，必须用 `fieldset` 包裹整组，并由 `legend` 说明这一组在问什么。

## 为什么
书的要求是硬的：要把多个控件归成一组，就必须用 `fieldset` 包起来（p.87）。视觉上的分组（留白、边框、小标题）对读屏无效；只有 `fieldset` + `legend` 能让读屏在进入每个控件时报出「这属于哪一组」。

## 体征
单选组用一个 `<div>` 加一个 `<p>` 当标题；读屏逐个念选项却不说这组问的是什么；复选框组没有组名。

## 修复
`<fieldset><legend>通知方式</legend>…</fieldset>`，视觉样式再自定义；`legend` 可以视觉隐藏但必须存在。

## 正例反例
正例：`fieldset` + `legend`「付款方式」，内含三个 radio。
反例：`div` + `h3` 假装分组，读屏只念出三个孤立的 radio。

## 证据与边界
> "To group multiple controls, we must wrap them in a fieldset." —— p.87

边界：单个控件不需要 `fieldset`；成组判断看「是否共享一个提问」，不是看视觉上挨得近不近。
