---
id: IDP-06
type: rule
stance: constraint
title: 收起的元素不能还能 Tab 到
summary: 视觉上藏起来但没移出 Tab 序列，焦点会掉进空白
domain: a11y
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.171 / A Menu Button"
    relation: quote
    note: 不可见元素不供操作，因此永远不该可聚焦
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不可见的元素不供操作，因此不应留在可聚焦序列里；收起菜单时要把它的内容移出 Tab 序列。

## 为什么
原书说菜单用 hidden 属性收起，内容在关闭时不可聚焦，并给出理由：不可见元素不是给人操作的，永远不该可聚焦（p.171）。否则键盘用户会 Tab 进一个自己看不见的控件。

## 体征
折叠菜单用 `transform` 移出屏幕、或用 `opacity: 0`、`height: 0` 收起，DOM 仍在且没有 hidden/display:none；按 Tab 时焦点消失在空白处，再按一次就触发了一个看不见的链接；读屏用户念出一串视口外的导航项，以为菜单是开着的。

## 修复
收起时用 `hidden` 属性（书里的做法，p.171）或 `display: none`，不要只靠视觉位移把元素挪出视野；展开时移除 `hidden`。视觉过渡需要保留布局时，至少用 `inert` 把子树移出 Tab 序列与可访问树（应用做法，原书未涉及）。

## 正例反例
正例：`<ul hidden>…</ul>` 收起，展开时脚本移除 hidden。
反例：`<ul style="transform: translateY(-100vh)">…</ul>`，链接仍能被 Tab 到。

## 证据与边界
> "Invisible elements are not for operation, so they should never be focusable." —— p.171

边界：这条针对的是「视觉上不可见、却还留在 DOM 里」的交互内容。用 `aria-hidden="true"` 藏语义但不移出 Tab 序列，同样会让焦点落到无名称的控件上，属于同一类错误（原书未单独讨论 aria-hidden 与焦点的组合）。
