---
id: FDP-19
type: rule
stance: constraint
title: 筛选别一选就自动提交
summary: 自动提交会让方向键没法在单选组里移动
domain: a11y
scope: []
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.296 / Form Design Patterns"
    relation: quote
    note: 键盘用户在单选组里动一下就提交了
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
筛选表单不要在选项变化时立刻自动提交（尤其是单选/复选组）：键盘用户将无法用方向键在组内移动而不触发提交。

## 为什么
书的观察是一条具体的键盘行为：因为每次变化就提交，键盘用户没法从一个单选按钮移到另一个而不让表单被提交（p.296）。方向键在单选组里本来就是「移动焦点」，自动提交把「移动」变成了「执行」——用户还没选完就被换了结果。

## 体征
用方向键浏览单选组时结果页不断刷新、焦点丢失；读屏播报被页面重载打断；只能靠 Tab 逐步绕开。

## 修复
改为显式提交（「应用筛选」按钮），或用带防抖的提交且保证焦点保留在组内；若必须即时生效，至少让方向键移动不触发提交（监听 click/change 而非 focus）。

## 正例反例
正例：勾选多个筛选后点「应用筛选」，焦点仍在原处。
反例：点一下单选就整页刷新，焦点回到页首。

## 证据与边界
> "As a result, keyboard users won’t be able to move from one radio button to another without the form being submitted." —— p.296

边界：这条针对**组内**键盘导航；单个复选框的即时筛选（如「只看有货」）在焦点不被抢走时仍可即时生效。
