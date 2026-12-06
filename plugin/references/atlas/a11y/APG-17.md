---
id: APG-17
type: rule
stance: constraint
title: 网格在 Tab 序列里只占一个停靠点
summary: 每格都进 Tab 序列，穿过一张表要按几十次
domain: a11y
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Grid Pattern / About This Pattern"
    relation: quote
    note: APG 规定网格内只有一个可聚焦元素进入页面 Tab 序列
    clause: "APG — Grid Pattern / About This Pattern"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/grid/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

网格这个复合控件里，只有一个可聚焦元素留在页面的 Tab 序列中。

## 为什么

Tab 的职责是穿越页面，不是穿越表格。引文把网格内的 Tab 停靠点收成一个：进表一次、出表一次，格子之间用方向键走。若每格都留在 Tab 序列里，一个二十行的表格要按上百次 Tab 才出得去，表后面那个「下一步」按钮对键盘用户就是不可达的。

## 体征

- 按 Tab 逐个进入单元格，按几十次才离开这张表。
- 表内某格有焦点时按 Tab，焦点进的是本表下一格，而不是页面下一个控件。
- Shift+Tab 回退同样逐格走，退出去要再按一遍。

## 修复

roving tabindex：当前活动格 `tabindex="0"`，其余 `-1`；方向键移动时同步改 `tabindex` 并 `focus()`。扫描器判法：`role="grid"` 内 `tabindex="0"` 的可聚焦元素计数多于 1，判失败；一个可聚焦元素都没有（网格整体进不了 Tab 序列），同样判失败。

## 正例反例

正例：二十行的表格里，整表只有一个 `tabindex="0"`，Tab 一步跨出去。
反例：每个 `<td role="gridcell">` 都写 `tabindex="0"`，Tab 一路按下去。

## 证据与边界

> "Only one of the focusable elements contained by the grid is included in the page tab sequence." —— APG — Grid Pattern

边界：和标签栏那条（APG-03）是同一个原理——复合控件只留一个停靠点，组件内用方向键；区别在网格的活动格会随焦点移动，停靠点得跟着走。Enter 进入格内控件编辑时会短暂多出一个停靠点，那是模式切换，不算违反；退出编辑后要回到单点。`role="table"` 不是复合控件，不在本条射程内。
