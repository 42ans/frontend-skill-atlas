---
id: APG-03
type: rule
stance: constraint
title: 标签页用方向键切换，不用 Tab 逐个走
summary: Tab 逐个穿过标签，键盘用户被拖慢
domain: a11y
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Tabs Pattern / Keyboard Interaction"
    relation: quote
    note: APG 规定方向键在标签之间移动焦点，Tab 键离开标签栏
    clause: "APG — Tabs Pattern"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/tabs/"
  - ref: wai-aria-apg
    loc: "Tabs Pattern / Keyboard Interaction"
    relation: quote
    note: Tab 键在标签栏与标签面板之间交接焦点
    clause: "APG — Tabs Pattern"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/tabs/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
标签栏内用左右方向键在标签间移动；Tab 键离开标签栏，焦点落到页面 tab 顺序的下一个元素（通常是标签面板）。

## 为什么
APG 把标签栏当作一个复合控件：方向键在标签之间移动，Tab 只需一次就能从标签栏走到面板，避免 Tab 被每个标签逐个消耗。

## 体征
- 按 Tab 要穿过每一个标签才到面板，标签一多就像掉进焦点陷阱。
- 按左右方向键没反应，焦点卡在当前标签上。
- 面板里没有可聚焦内容时，Tab 直接跳到页尾，用户以为内容为空。

## 修复
给 `role="tablist"` 实现 roving tabindex：当前标签为 `tabindex="0"`，其余为 `-1`；左右键移动焦点（可选同时激活），Home/End 到首尾；每个 `role="tabpanel"` 设 `tabindex="0"`，并用 `aria-labelledby` 指回对应标签。

## 正例反例
正例：左右键更新 `aria-selected` 与 roving tabindex，Tab 从当前标签直接进入面板。
反例：每个标签都留 `tabindex="0"`，Tab 逐个走，方向键完全不绑。

## 证据与边界
> "<kbd>Left Arrow</kbd>: moves focus to the previous tab. If focus is on the first tab, moves focus to the last tab." —— APG — Tabs Pattern
> "When the tab list contains the focus, moves focus to the next element in the page tab sequence outside the tablist, which is the tabpanel unless the first element containing meaningful content inside the tabpanel is focusable." —— APG — Tabs Pattern

边界：手动激活（方向键只移焦点，Enter/Space 才切换）同样符合 APG，只要 Tab 能离开标签栏；原生没有 tabs 元素，这套行为必须自己实现。
