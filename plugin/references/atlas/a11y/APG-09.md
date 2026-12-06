---
id: APG-09
type: rule
stance: constraint
title: 空格键要能切换列表项的选中状态
summary: 空格没反应，多选列表只能靠鼠标点
domain: a11y
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Listbox Pattern / Keyboard Interaction"
    relation: quote
    note: APG 把「改选中」交给空格：焦点在哪一项，空格就切哪一项
    clause: "APG — Listbox Pattern / Keyboard Interaction"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/listbox/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

焦点在列表的某一项上时，按空格键切换这一项的选中状态。

## 为什么

引文把「改选中」这件事明确交给了空格：焦点在哪一项，空格就切哪一项。方向键负责搬焦点，空格负责落子——这两件事分开，用户才能先在列表里走一圈、再决定选哪些。空格失灵，键盘用户就只剩移动的能力。

## 体征

- 按空格，页面往下滚了一屏，选中状态纹丝不动。
- 多选列表里只能选出第一项，再按空格还是那一项。
- 已经选中的项按空格取消不掉，用户只能刷新页面重来。

## 修复

在 `role="listbox"` 上监听 `keydown`，`event.key === " "` 时先 `preventDefault()` 拦住滚动，再翻转当前焦点项的 `aria-selected`。焦点项要有稳定记录：roving tabindex 或 `aria-activedescendant` 二者选一，切换选中时不要顺手搬走焦点。

## 正例反例

正例：空格 `preventDefault()` 后翻 `aria-selected`，焦点留在原项，读屏报「已选中」。
反例：只给每项绑 `click`，键盘能移焦点、按空格却什么都不发生。

## 证据与边界

> "<kbd>Space</kbd>: changes the selection state of the focused option." —— APG — Listbox Pattern

边界：引文只说空格切选中，没说单选还是多选，两种都适用；Ctrl/Shift 加方向键的区间选择是同节另外的条目，本条不替它补。原生 `<select multiple>` 自带这套键盘行为，自己搭 `role="listbox"` 才要一条条实现。
