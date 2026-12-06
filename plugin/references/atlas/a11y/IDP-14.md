---
id: IDP-14
type: rule
stance: constraint
title: 按钮就用 button 元素
summary: div 做的按钮不可聚焦，键盘用户根本按不动
domain: a11y
scope: [web]
platform: web
severity: P0
detect: scanner
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.18 / Introduction"
    relation: quote
    note: div 不可聚焦、不可用键盘操作，button 可以
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
页面上的按钮应当用 `<button>` 元素实现；用 div 或 span 加点击事件拼出来的按钮不可聚焦，也不能用键盘操作。

## 为什么
原书说 div 不像专门用途的 button，在当前形态下既不可聚焦、也不能用键盘操作（p.18）；而有人是只能用键盘的（鼠标需要更精细的动作控制）。div 在语义上还是惰性的，不会向非视觉用户传达「这是按钮」。

## 体征
`<div class="btn" onclick="…">开始</div>`：Tab 直接跳过它，Enter 和空格都没反应，读屏只念出里面的「开始」两个字，不说是按钮。鼠标用户一切正常，所以问题在鼠标测试里看不见。

## 修复
换成 `<button type="button">开始</button>`，表单内提交用 `type="submit"`，把点击逻辑挂到 button 上，原有 CSS 类照旧可用。如果行为是跳转到另一个页面或锚点，用 `<a href="…">`，也不要用 div。

## 正例反例
正例：`<button type="button">开始</button>`，Tab 可到、Enter 可触发。
反例：`<div class="btn" onclick="start()">开始</div>`。

## 证据与边界
> "The <div> element, unlike the purpose-built <button> element, is not (in its current form) focusable or operable by keyboard." —— p.18

边界：原书说 div「in its current form」不可聚焦，留了口子——补 tabindex、role 和键盘事件也能模拟出按钮。但作者的主张是用已经设计好的标准元素：包容性设计师知道何时自己设计、何时采用现成的（p.19）。
