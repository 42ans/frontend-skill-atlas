---
id: APG-05
type: rule
stance: constraint
title: 菜单按钮打开后焦点要进第一项
summary: 打开后焦点没进菜单，方向键等于失灵
domain: a11y
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Menu Button Pattern / Keyboard Interaction（Enter/Space）; Menu and Menubar Pattern / Escape"
    relation: quote
    note: APG 要求 Enter/Space 打开菜单并把焦点放到第一项；Escape 关闭与归还见 Menu and Menubar Pattern
    clause: "APG — Menu Button Pattern"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/"
  - ref: wai-aria-apg
    loc: "Menu Button Pattern / Keyboard Interaction"
    relation: quote
    note: Space 也要能打开菜单并聚焦第一项
    clause: "APG — Menu Button Pattern"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/"
  - ref: wai-aria-apg
    loc: "Menu and Menubar Pattern / Keyboard Interaction"
    relation: quote
    note: Escape 关闭菜单并把焦点还给打开它的按钮
    clause: "APG — Menu and Menubar Pattern"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/menubar/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
菜单按钮用 Enter/Space 打开菜单并把焦点移到第一项，Escape 关闭。

## 为什么
APG 要求打开后焦点进入菜单，键盘用户才能直接用方向键在项间移动；Escape 提供不选择任何项也能退出的路径。

## 体征
- 按 Enter 后菜单出现了，但焦点还在按钮上，按方向键没反应。
- 按 Esc 菜单不关，焦点困在菜单里，只能 Tab 逃出去。
- 读屏不播报菜单已展开，用户不知道可以继续操作。

## 修复
按钮上处理 Enter/Space（原生 `<button>` 的 `click` 也会被这两个键触发），打开后对第一个 `role="menuitem"` 调用 `focus()`；用 `aria-haspopup="menu"` 与 `aria-expanded` 同步状态；Escape 关闭并把焦点还给按钮。

## 正例反例
正例：打开时 `menu.querySelector('[role="menuitem"]').focus()`，关闭时 `button.focus()`。
反例：只切换 `hidden` 属性，焦点始终留在按钮上。

## 证据与边界
> "<kbd>Enter</kbd>: opens the menu and places focus on the first menu item." —— APG — Menu Button Pattern
> "Space</kbd>: Opens the menu and places focus on the first menu item." —— APG — Menu Button Pattern
> "Escape</kbd>: Close the menu that contains focus and return focus to the element or context, e.g., menu button or parent <code>menuitem</code>, from which the menu was opened." —— APG — Menu and Menubar Pattern

边界：APG 的 menu 是应用菜单（`role="menu"`），不是网站导航链接列表，别给普通导航套这套语义；原生 `<button>` 已把 Enter/Space 转成 click，打开逻辑写在 click 里更稳。
