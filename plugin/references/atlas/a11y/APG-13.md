---
id: APG-13
type: rule
stance: constraint
title: 微调框上方向键要能加值
summary: 上方向键不生效，数字框只能手敲
domain: a11y
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Spinbutton Pattern / Keyboard Interaction"
    relation: quote
    note: APG 规定 Up Arrow 增大当前值
    clause: "APG — Spinbutton Pattern / Keyboard Interaction"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

焦点在微调框上时，按 Up Arrow 让当前值增大。

## 为什么

数字框的加减按钮常常只有十几个像素，鼠标能点、键盘却到不了——或者 Tab 能到，但焦点落在按钮上之后文本框里的光标位置就丢了。方向键把加值做成一条纯键盘路径，不用离开输入位置就能调。

## 体征

- 按 Up Arrow 光标跳到文本开头，值不变。
- 加减按钮是两个独立 `tabindex="0"` 的方块，键盘要按 Tab 两次才能到其中一个。
- 键盘能调值，但调完焦点跑出输入框，用户得重新点回去继续打字。

## 修复

在 `role="spinbutton"` 的元素上监听 `keydown`：`ArrowUp` 时 `preventDefault()`（否则光标会跳行首）再按步长加值，`ArrowDown` 同理减。步长和上下限自己定，越界时夹住并把当前值写回可见文本。按钮保留给鼠标，但不要放进 Tab 序列（`tabindex="-1"`），键盘路径走方向键。

## 正例反例

正例：`onKeyDown` 里 `ArrowUp` → `stepUp()` 并 `preventDefault()`，值同步进 `aria-valuenow`。
反例：只有两个 `<button>` 加减号，没有键盘处理，`ArrowUp` 把光标送去文本开头。

## 证据与边界

> "<kbd>Up Arrow</kbd>: Increases the value." —— APG — Spinbutton Pattern

边界：引文只覆盖 Up Arrow；Down Arrow 减值是同节另一条，本条不替它立论。步长大小、按住连发、`PageUp` 大步进这些引文都没规定，属于实现选择。原生 `<input type="number">` 已自带方向键调值，这条针对自建 `role="spinbutton"`；若用原生元素但仍屏蔽了方向键（例如全局快捷键拦截），同样判失败。
