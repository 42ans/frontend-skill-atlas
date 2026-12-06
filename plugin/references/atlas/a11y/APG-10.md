---
id: APG-10
type: rule
stance: constraint
title: 焦点和选中是两个状态，不能合并
summary: 把 focus 当 selected 用，读屏报的和实际选的不一致
domain: a11y
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Listbox Pattern / Note"
    relation: quote
    note: APG 点明 DOM 焦点与选中状态在功能上是两回事
    clause: "APG — Listbox Pattern / Note"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/listbox/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

DOM 焦点（当前 `activeElement`）与选中状态是功能上分开的两件事：焦点落在哪一项、选中了哪一项，可以不是同一项。

## 为什么

引文把两者明确定义为不同的东西。读屏也分开播报：焦点由「你在哪」驱动，选中由「你选了谁」驱动。一旦实现里用一个变量同时表示它们，方向键移动焦点就会连带改掉选中，用户没有「先看看再决定」的中间态；反过来，程序改选中不动焦点，视觉上又看不出变化。

## 体征

- 方向键移过哪一项，哪一项就变成选中态，用户只是路过也被算作选了。
- 焦点停在 A，画面高亮的是 B，读屏念 A、视觉指 B。
- 用同一套 `.active` class 表示焦点与选中，键盘用户和鼠标用户看到的状态对不上。

## 修复

两套状态分开存：焦点用 `tabindex` / `aria-activedescendant` 表示，选中用 `aria-selected` 表示。移动焦点只改前者；`Space` 或点击才改后者。样式也分开写，焦点环和选中底色用不同视觉，别共用一条规则。

## 正例反例

正例：`focusIndex` 与 `selectedIndex` 是两个字段，方向键只动 `focusIndex`。
反例：`activeIndex` 一个字段同时喂 `tabindex` 和 `aria-selected`，焦点走哪选中跟哪。

## 证据与边界

> "DOM focus (the active element) is functionally distinct from the selected state." —— APG — Listbox Pattern

边界：引文只立了「两者不同」，没有规定焦点移动时选中是否跟随——`aria-activedescendant` 与「选择跟随焦点」的模式在同节另述，不在本条射程。原生 `<select>` 的选中与焦点由浏览器分别维护，这一条主要是自建 listbox 时的坑。
