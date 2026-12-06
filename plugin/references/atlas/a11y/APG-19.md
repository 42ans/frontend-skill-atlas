---
id: APG-19
type: rule
stance: constraint
title: 微调时焦点留在输入框里
summary: 点一下加号焦点跳到按钮上，接着打字就没了
domain: a11y
scope: [web]
platform: web
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Spinbutton Pattern / Note"
    relation: quote
    note: 操作微调框期间焦点保持在文本框内
    clause: "APG — Spinbutton Pattern / Note"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

操作微调框的整个过程里，焦点留在文本框内，不因为按了加减按钮就搬到按钮上。

## 为什么

引文把操作期间的焦点钉在文本框上。焦点一搬走，正在输入的东西就断了：输入法状态、光标位置、还没提交的半截数字都留在原处。用户点一下加号、想在同一个框里再补一位，得用鼠标点回去再把光标挪到末尾——鼠标用户都得重来，键盘用户更糟。

## 体征

- 点加号后焦点落在按钮上，再敲数字改不了值。
- 按 Tab 到加号按钮加一次值，焦点留在按钮上，要再 Tab 一次才回输入框。
- 读屏在点加号后播报「按钮」，新值没被念出来。

## 修复

加减按钮设 `type="button"` 且 `tabindex="-1"`，不占独立停靠点；在按钮的 `mousedown` 上 `preventDefault()`，保住文本框的焦点。值更新后把焦点显式还给 input，新值同步写进 `aria-valuenow`。

## 正例反例

正例：`onMouseDown={(e) => e.preventDefault()}`，点击只改值，焦点不动。
反例：两个 `<button>` 各自 `tabindex="0"`，点击后焦点跟着按钮走。

## 证据与边界

> "Focus remains on the text field during operation." —— APG — Spinbutton Pattern

边界：引文只说焦点留在哪，没说按钮该不该存在、上限下限怎么夹；也不涉及方向键调值（那是同节键盘交互条目的事）。用原生 `<input type="number">` 时不要用 `<label>` 把减号按钮包进去——点标签会把焦点送到输入框，反而打断加减按钮的连续点击；这一句是推断，不是引文。
