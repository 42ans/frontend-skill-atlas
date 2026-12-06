---
id: APG-01
type: rule
stance: constraint
title: 模态对话框关掉后焦点要回到原处
summary: 关闭后焦点不归还，键盘用户会丢失来路
domain: a11y
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Dialog (Modal) Pattern / Keyboard Interaction"
    relation: quote
    note: APG 要求打开时把焦点移入对话框，关闭后归还给触发它的元素
    clause: "APG — Dialog (Modal) Pattern"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/"
  - ref: wai-aria-apg
    loc: "Dialog (Modal) Pattern / Keyboard Interaction"
    relation: quote
    note: 打开时焦点必须落到对话框内的元素上
    clause: "APG — Dialog (Modal) Pattern"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
模态对话框打开时焦点移入其中，关闭后焦点回到打开它的那个元素。

## 为什么
APG 把焦点移入列为模态对话框的固定行为，让键盘和读屏用户直接进入内容；关闭后归还，是为了不丢失上下文、不从文档开头重新找。

## 体征
- 打开对话框后按 Tab，焦点仍在背后的页面上跑，读屏不报对话框标题。
- 按 Esc 或点关闭后，焦点跳到 `<body>` 开头，要重新 Tab 很多次才回到原按钮。
- 关闭后读屏没有说明焦点去了哪里，用户不知道自己被送回了哪。

## 修复
打开前记录 `document.activeElement` 作为触发元素，打开后把焦点放到对话框内第一个可聚焦元素（或标题）；关闭时对该元素调用 `focus()`。若对话框内容异步加载，等内容挂载后再设焦点，不要聚焦到即将被替换的节点。

## 正例反例
正例：打开前 `const opener = document.activeElement`，关闭时 `opener?.focus()`，并让对话框容器在关闭动画结束后再卸载。
反例：只把对话框设为 `display: none`，焦点留在已隐藏的按钮上，读屏静默。

## 证据与边界
> "When a dialog closes, focus returns to the element that invoked the dialog unless either:" —— APG — Dialog (Modal) Pattern
> "When a dialog opens, focus moves to an element inside the dialog." —— APG — Dialog (Modal) Pattern

边界：APG 留了两个例外——触发元素已不存在，或工作流设计上焦点去别处更合理。原生 `<dialog>` 的 `showModal()`/`close()` 已处理初始聚焦与归还，自定义弹层要自己补；非模态 `<dialog>.show()` 不要求焦点移入。
