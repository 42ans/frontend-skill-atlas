---
id: APG-11
type: rule
stance: constraint
title: 列表的选中状态只能用一种写法
summary: 同一列表混用两种选中属性，读屏两头对不上
domain: a11y
scope: [web]
platform: web
severity: P2
detect: scanner
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Listbox Pattern / WAI-ARIA Roles, States, and Properties"
    relation: quote
    note: 用 aria-selected 表示选中时，任何选项都不得再写 aria-checked
    clause: "APG — Listbox Pattern / WAI-ARIA Roles, States, and Properties"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/listbox/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

列表用 `aria-selected` 表示选中态时，任何选项上都不再出现 `aria-checked`。

## 为什么

两个属性的语义不同：`aria-selected` 是「在这一组里被选中」，`aria-checked` 是「这个开关处于什么状态」。同一份选中事实用两种写法各表示一遍，读屏只能挑一个念，另一处就成了永远对不上的第二真相；改状态时漏改其中之一，报出来的就是矛盾的。

## 体征

- 选项既有 `aria-selected="true"` 又有 `aria-checked="false"`，读屏念「未选中」但视觉上是选中态。
- 一部分选项用 `aria-selected`，另一部分用 `aria-checked`，同一列表两套语义。
- 点击切换只更新其中一个属性，另一个停在旧值。

## 修复

选定一种：可多选的列表用 `role="option"` + `aria-selected`；需要复选语义时用 `role="option"` + `aria-checked`（如 `role="listbox"` 内配 `aria-checked` 的复选列表），全列表统一。改状态时只走一个写入口。扫描器判法：容器 `role="listbox"` 内若同时存在带 `aria-selected` 与带 `aria-checked` 的选项，判失败；同一选项上同时带这两个属性，也判失败。

## 正例反例

正例：所有选项只有 `aria-selected`，切换时统一走 `setSelected()`。
反例：默认项写 `aria-selected="true"`，其余项写 `aria-checked="false"`，两套状态各管一半。

## 证据与边界

> "If the selection state is indicated with <code>aria-selected</code>, then <code>aria-checked</code> is not specified for any options." —— APG — Listbox Pattern

边界：这条禁的是「同一列表里两套选中语义并存」，不是禁 `aria-checked` 本身——用它表示复选是合法的另一条路，只是要全列表一致。`role="grid"` 的行选中、`role="tree"` 的节点选中各有各的规矩，不在本条射程。
