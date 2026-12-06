---
id: APG-18
type: rule
stance: constraint
title: 收起的手风琴面板不能留下可聚焦内容
summary: 面板收起了，里面的链接还能 Tab 到
domain: a11y
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Accordion Pattern / Keyboard Interaction"
    relation: quote
    note: 手风琴内所有可聚焦元素都在页面 Tab 序列里，Tab 正常移向下一处
    clause: "APG — Accordion Pattern / Keyboard Interaction"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/accordion/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

手风琴里的所有可聚焦元素都在页面的 Tab 序列里，Tab 把焦点移到下一个可聚焦元素——手风琴不截断、不循环、不吞掉这一步。

## 为什么

引文的后半句是关键：不是「手风琴内的元素在序列里」，而是「全部都在页面序列里」。由此推出一个常见坑——收起的面板如果只是视觉上藏了（`height:0`、`overflow:hidden`），里面的链接和按钮仍留在 Tab 序列里。键盘用户 Tab 进一片看不见的区域，屏幕上的焦点环消失，读屏念的是一段画面上不存在的内容。

## 体征

- 收起面板里的链接仍能被 Tab 到，焦点跑到画面上没有的地方。
- Tab 在手风琴内部绕圈，走到最后一个标题又回到第一个，出不去。
- 展开第二个面板后，第一个面板的内容还在 Tab 序列里。

## 修复

收起时用 `hidden` 属性或 `display:none`，让整棵子树离开 Tab 序列；`height:0` + `overflow:hidden`、`visibility:hidden`、`opacity:0` 都不足以移出序列（`aria-hidden="true"` 也不移出）。扫描器判法：对每个 `aria-expanded="false"` 的面板，取其计算样式为可见的可聚焦后代，数量大于 0 即判失败。

## 正例反例

正例：面板收起时 `hidden` 生效，Tab 从标题直接走到下一个控件。
反例：面板用 `max-height:0` 收起，内部 `<a>` 仍在 Tab 序列里。

## 证据与边界

> "<kbd>Tab</kbd>: Moves focus to the next focusable element; all focusable elements in the accordion are included in the page <kbd>Tab</kbd> sequence." —— APG — Accordion Pattern

边界：这条只管「Tab 序列完整」，不管面板内的可聚焦元素该不该存在——是否需要 `aria-hidden` 配套、开合动画期间如何过渡，引文都没说。与标签栏那条（APG-03）的方向相反：那条要求 Tab 离开组件、方向键在组件内走；手风琴是多个独立按钮，Tab 就该逐个经过展开着的标题。
