---
id: FDP-17
type: rule
stance: constraint
title: 搜索框也要有（可隐藏的）标签
summary: 不能让读屏用户先跳到按钮去猜
domain: a11y
scope: []
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.270 / Form Design Patterns"
    relation: quote
    note: 即使视觉隐藏，也要有标签
review: unreviewed
modality_check: 原文用 should still include a label（仍应包含标签），是规范语气；本库记为约束，指「搜索框在 DOM 里不得没有标签」，视觉隐藏允许。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
搜索框即使视觉上不显示标签，也必须保留一个供读屏读取的标签；不能让用户先跳到按钮去猜这个框是搜什么的。

## 为什么
书的说法是：仍然要为读屏用户保留标签——他们不该为了知道这个框是干什么的，而先跳到按钮上去找线索（p.270）。搜索框的视觉惯例（放大镜、位置）对视力用户足够，对读屏用户不构成信息。

## 体征
搜索框只有 `placeholder` 与一个放大镜图标按钮；读屏念「编辑框」+「按钮」；`<input>` 无 `label`、无 `aria-label`。

## 修复
给搜索框配 `<label>`（可用视觉隐藏类），或至少 `aria-label="搜索"`；按钮文案与标签共同说明范围。

## 正例反例
正例：视觉只有放大镜，DOM 里有 `label for="q"` 读作「搜索」。
反例：只有 placeholder「搜索…」，输入后连提示都没了。

## 证据与边界
> "But you should still include a label for screen reader users: they shouldn’t have to skip ahead to the button in the hope that its label provides a clue." —— p.270

边界：视觉隐藏是允许的，**DOM 里不能没有**；placeholder 不能充当标签（`FORM-07`、`IDP-17`）。
