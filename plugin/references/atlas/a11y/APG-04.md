---
id: APG-04
type: rule
stance: constraint
title: 下拉展开状态要写进 aria-expanded
summary: 展开状态不写进 aria-expanded，读屏失真
domain: a11y
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Combobox Pattern / WAI-ARIA Roles, States, Properties"
    relation: quote
    note: APG 要求 combobox 用 aria-expanded 反映弹出层是否展开
    clause: "APG — Combobox Pattern"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
组合框展开时 `aria-expanded` 为 `true`，收起时为 `false`。

## 为什么
APG 要求把弹出层的可见性同步到 `aria-expanded`，读屏用户才知道列表已展开、还能不能继续输入来筛选。

## 体征
- 展开下拉后读屏仍报「已折叠」，用户不知道列表已经出现。
- 收起后 `aria-expanded` 还是 `true`，读屏提示与画面不一致。
- 用户按方向键想进列表，却不知道焦点该往哪走。

## 修复
在 combobox 元素上维护 `aria-expanded`：展开设 `true`、收起设 `false`，在展开/收起的同一个状态入口统一更新，不要只切 CSS class；同时保证 `aria-controls` 指向列表、`aria-haspopup="listbox"`。

## 正例反例
正例：`setOpen(next)` 里同时更新 `aria-expanded` 与弹出层可见性。
反例：只给容器加 `.open` 类控制高度，`aria-expanded` 永远停在 `false`。

## 证据与边界
> "When the popup element is visible, <code>aria-expanded</code> is set to <code>true</code>." —— APG — Combobox Pattern

边界：`aria-expanded` 只反映展开状态，不替代 `aria-activedescendant` 或焦点管理；用原生 `<select>` 时浏览器已自带展开语义，不必再包一层 combobox。
