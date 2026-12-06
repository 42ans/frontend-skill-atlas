---
id: APG-08
type: rule
stance: constraint
title: 手风琴标题里只能有一个按钮
summary: 标题里塞徽标和链接，读屏念不出它是个开关
domain: a11y
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Accordion Pattern / WAI-ARIA Roles, States, and Properties"
    relation: quote
    note: 标题文字必须装在有 button 角色的元素里
    clause: "APG — Accordion Pattern / WAI-ARIA Roles, States, and Properties"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/accordion/"
  - ref: wai-aria-apg
    loc: "Accordion Pattern / WAI-ARIA Roles, States, and Properties"
    relation: quote
    note: 标题元素内只放这个按钮，别的都不许放
    clause: "APG — Accordion Pattern / WAI-ARIA Roles, States, and Properties"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/accordion/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

手风琴每个标题的文字装在一个具有 button 角色的元素里；这个标题元素内部只放这一个按钮。

## 为什么

两件事分层：外层 heading 让读屏的大纲导航能跳到这一段，内层 button 让它可 Tab、可 Enter/Space、可携带展开态。拆开之后播报是「标题 3 级，按钮，已折叠」，合成一句才念得通。标题里另塞徽标或链接，读屏在本来一句话的标题中间插进别的文本，按钮的边界也糊了。

## 体征

- 标题是带 `onclick` 的 `<div>`，读屏只念文字，不报它可操作、也不报展开没展开。
- `<h3>` 里除了按钮还挂着「推荐」徽标和帮助链接，标题读到一半拐去念别的东西。
- 点击区铺满整个 `<h3>`，键盘却 Tab 不到，鼠标能开、键盘开不了。

## 修复

`<h3><button aria-expanded="false" aria-controls="panel-1">标题</button></h3>`；徽标、帮助链接挪到按钮外、heading 外，或放进按钮内部作为按钮文本的一部分。扫描器判法：每个 accordion 标题检查两件事——heading 内是否存在 `[role="button"]` 或原生 `<button>`；该 button 是否 heading 的唯一元素子节点。

## 正例反例

正例：`<h3>` 只有一个子节点 `<button>`，按钮里是标题文字加一枚图标。
反例：`<h3><span>标题</span><a href="#">帮助</a></h3>`，点击行为绑在 `<h3>` 上。

## 证据与边界

> "The title of each accordion header is contained in an element with role <a href="#button" class="role-reference">button</a>." —— APG — Accordion Pattern
> "The <code>button</code> element is the only element inside the <code>heading</code> element." —— APG — Accordion Pattern

边界：第二条是硬要求，heading 里连 `sr-only` 辅助文本、装饰性 span 都算多余元素，需要就放进按钮内部。层级数字（`h2` 还是 `h3`）APG 这两句没管，按页面大纲自己定。这条只管结构；按钮开合后 `aria-expanded` 怎么变、面板要不要 `role="region"`，是同节另外的条目，不在本条射程内。
