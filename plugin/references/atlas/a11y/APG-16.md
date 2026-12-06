---
id: APG-16
type: rule
stance: constraint
title: 网格的每个单元格都要能接住焦点
summary: 只有部分格子可聚焦，方向键走到一半就断了
domain: a11y
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Grid Pattern / Data Grids For Presenting Tabular Information"
    relation: quote
    note: 网格里每一格要么自身可聚焦，要么内含可聚焦元素，与内容是否可编辑无关
    clause: "APG — Grid Pattern / Data Grids For Presenting Tabular Information"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/grid/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

网格里每个单元格，要么自身可聚焦，要么包含一个可聚焦元素；单元格内容是只读文本还是可编辑控件，都按同一条办。

## 为什么

引文把前提说得很直：这条不看内容类型。网格的导航模型是按格子走的——方向键从一格到下一格。某一格没有可聚焦的东西，焦点在那里无处可落，键盘路径就断在列中间：用户按右键，焦点跳过这一格，读屏也不报它的内容，等于这一格对键盘用户不存在。

## 体征

- 只读的表头列没有 `tabindex`，方向键经过时焦点直接跳到再下一格。
- 同一行里有的格子能聚焦、有的不能，按右键时焦点跳跃。
- 空格子把焦点吞掉，按方向键没反应，用户以为表格坏了。

## 修复

给每个单元格加 `tabindex="-1"`，只让当前活动格是 `"0"`（roving tabindex）。格子里有按钮、输入框时，控件保留自己的可聚焦性，格子本身也仍要可聚焦。扫描器判法：遍历 `role="grid"` 内的 `[role="gridcell"]` / `[role="columnheader"]` / `[role="rowheader"]`，若某格既没有 `tabindex` 属性、内部也没有可聚焦后代，判失败。

## 正例反例

正例：所有 cell 都带 `tabindex="-1"`，活动格为 `"0"`；只读文本格同样可聚焦。
反例：只有含按钮的格子设了 `tabindex`，纯文本格一个都没有。

## 证据与边界

> "In a grid, every cell contains a focusable element or is itself focusable, regardless of whether the cell content is editable or interactive." —— APG — Grid Pattern

边界：这条要求「能接住焦点」，不等于要求每格都靠 Tab 停靠——整个网格仍只有一个 Tab 停靠点（同节另一条）。焦点落在格子上还是落在格内控件上，APG 另有取舍章节，本条不裁决。`role="table"`（非交互表格）不吃这条，它不需要逐格聚焦。
