---
id: FDP-16
type: rule
stance: constraint
title: 提交按钮是最后一个可交互项
summary: 次要链接放到表单之前
domain: component
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.217 / Form Design Patterns"
    relation: quote
    note: 提交按钮在表单末尾，符合用户预期
review: unreviewed
modality_check: 原文用 should（应为），不是 must；本库记为约束，指「提交按钮之后不应再有可交互元素」这一位置要求，理由是键盘 Tab 顺序与用户预期。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
提交按钮应当是表单里最后一个可交互元素。次要链接（忘记密码、返回、条款）放到表单**之前**，不要放在按钮之后。

## 为什么
书的理由是预期：提交按钮该在表单最后，因为用户就是这么预期的（p.217）。放到按钮之后的次要链接有两个副作用——键盘用户 Tab 过按钮后还会撞上几个「不是提交」的东西；视力用户则容易误点，或在想按提交时先碰到它。

## 体征
「忘记密码」挂在密码框右下、「提交」之后还有「取消」；Tab 顺序里按钮后面又冒出一个链接。

## 修复
把次要动作上移到表单开头（或与标题并列），保持提交按钮为最后一个可交互元素；必须并排的次要动作放在按钮**同一行左侧**而不是之后。

## 正例反例
正例：标题旁放「忘记密码？」，表单底部只有提交按钮。
反例：提交按钮下面紧跟「取消」「忘记密码」两个链接。

## 证据与边界
> "The submit button should be the last interactive element in the form because that’s what users expect." —— p.217

边界：这条讲的是**键盘与预期**，不是视觉位置——即使次要链接在视觉上靠左，只要 DOM 顺序在按钮之后，仍会破坏 Tab 顺序（见 `IDP-02`：焦点顺序跟着源码顺序走）。
