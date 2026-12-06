---
id: FLUENT-35
type: rule
stance: constraint
title: 工具提示要挂到目标元素上
summary: 只画出来不够，读屏得知道它属于哪个元素
domain: a11y
scope: [web]
platform: fluent
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Tooltip / Accessibility"
    relation: quote
    note: 提示要用 id 与 aria-describedby 关联目标元素
    clause: "Tooltip / Accessibility"
    url: "https://fluent2.microsoft.design/components/web/react/core/tooltip/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

工具提示要用 id 与 aria-describedby 关联到它说明的目标元素上，读屏用户才能拿到这段说明。

## 为什么

原文把关联方式写得很具体：一个 id 属性加 aria-describedby，对象是屏幕阅读器用户。它没有展开播报时机，也没规定提示内容的长度。

## 体征

提示是页面底部一个独立 div，DOM 里离目标很远；目标按钮只有 aria-label，读屏念完名字就结束，从不念提示里的补充说明；Tab 到按钮时提示不出现，也就无法被念；提示 id 写了，但目标元素上没有 aria-describedby。

## 修复

给提示容器一个 id，在目标元素上加 aria-describedby 指向它；关联关系不依赖提示此刻是否可见。提示里只放补充说明，别把按钮名称塞进去。

## 正例反例

正例：`<button aria-describedby="tt1">…</button><div id="tt1" role="tooltip">…</div>`。反例：提示渲染在 `body` 末尾且没有 id，目标元素只有 `title` 属性。

## 证据与边界

> "For screen reader users, connect tooltips to their target element with an `id` attribute and `aria-describedby`." —— Tooltip / Accessibility

边界：原文只给关联方式，没说提示该由 hover 还是 focus 触发，也没说内容长度上限——那两条不在本条射程。字段说明也要与输入框关联，机制相同但对象不同，见 IDP-12；元素该不该有名字见 IDP-05。原生 `title` 的属性提示算不算工具提示，原文未表态。
