---
id: FLUENT-21
type: rule
stance: suggestion
title: 一屏只留一个主要按钮
summary: 主要按钮只给最重要的动作，其余降为次要样式
domain: component
scope: [web]
platform: web
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Button / Layout"
    relation: quote
    note: 规范要求一个布局里只用一个主要按钮，留给最重要的动作
    clause: "Fluent 2 — Button"
    url: "https://fluent2.microsoft.design/components/web/react/core/button/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
一个布局里只放一个主要按钮，留给最重要的动作；其余动作改用次要或轻量样式。

## 为什么
规范要求一个布局只用一个主要按钮，并把它留给最重要的动作。多个同等强调的按钮会让用户看不出该点哪个。

## 体征
表单底部「保存」和「提交」都是实心主色；工具栏并排三个实心按钮；卡片里「查看」「编辑」「删除」全用主要样式。

## 修复
保留一个实心主按钮，其余降为次要（描边）或轻量（文字/图标）样式；两个动作同等重要时，先合并，或把次要动作收进菜单。

## 正例反例
正例：对话框底部只有「删除」是主按钮，「取消」是次要按钮。反例：列表页每行都放一个实心「编辑」按钮。

## 证据与边界
> "Only use one primary button in a layout for the most important action." —— Fluent 2 — Button

边界：约束单位是「一个布局」，不是整站或整个应用；不同区域各自可以有主按钮。原文只给原则，未规定主按钮的具体配色或尺寸。
