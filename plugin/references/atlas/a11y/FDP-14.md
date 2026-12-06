---
id: FDP-14
type: rule
stance: constraint
title: 整组无效时 aria-invalid 加在 fieldset
summary: invalid 的是组，不是某一个 radio
domain: a11y
scope: []
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.191 / Form Design Patterns"
    relation: quote
    note: 无线无效，不应用在单个 input 上
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
整组控件无效时，`aria-invalid` 应加在 `fieldset` 上，而不是加在单个 radio 或 checkbox 上。

## 为什么
书的判断是：把它直接放在 radio 上是错的，因为有效的不是单个输入项，而是整组（p.191）。状态要标在真正无效的那一层——标在单选项上，会读成「这个选项有问题」，还可能让读屏跳过其它选项。

## 体征
组级必填未选，`aria-invalid="true"` 挂在第一个 radio 上；其余选项仍是 `false`；读屏播报与实际错误不对应。

## 修复
把 `aria-invalid` 与错误说明挂在 `fieldset`（或组容器）上；单个选项只在自身确有错误时才标。

## 正例反例
正例：`fieldset[aria-invalid="true"]` + `legend` 里的错误文本。
反例：第一个 radio 标 invalid，其余正常。

## 证据与边界
> "Putting it directly on the radio button would be incorrect here, because it’s not the individual input that’s invalid — it’s the group." —— p.191

边界：这条与 `FDP-13` 配套：一个管**错误文本**挂哪，一个管**状态**挂哪，两处都要在组这一层。
