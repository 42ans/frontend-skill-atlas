---
id: IDP-05
type: rule
stance: constraint
title: 每个交互元素都要有名字
summary: 图标按钮没有可访问名称，读屏只会念「按钮」
domain: a11y
scope: [web]
platform: web
severity: P0
detect: scanner
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.166 / A Menu Button"
    relation: quote
    note: 所有交互元素都应有可访问名称，供辅助技术解释
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
所有交互元素都应带有可访问名称，否则辅助技术无法解释并播报它是什么。

## 为什么
原书把可访问名称对到 WCAG 4.1.2「Name, Role, Value」（p.166）：只有角色没有名字的控件，读屏只能念出「按钮」，用户不知道按下去会发生什么。作者还说，最简单可靠的名称来自可见文本。

## 体征
`<button><svg>…</svg></button>` 里外都没有文字，也没有 aria-label；读屏念「按钮」或者只念一个图形符号的名称（例如「黑色右指三角形」）；纯图标的关闭、搜索、菜单控件都是这样。

## 修复
优先给可见文字：书里的菜单按钮就带一个 "menu" 文本节点，作者说可见且可解析的标签最简单（p.166）。只能用图标时，补一个可访问名称——用 `.visually-hidden` 文字包在按钮里，或写 `aria-label="菜单"`；图标本身加 `aria-hidden="true"`，避免它自带的符号名被一起念出。

## 正例反例
正例：`<button><svg aria-hidden="true">…</svg><span class="visually-hidden">菜单</span></button>`。
反例：`<button><svg>…</svg></button>`，读屏只播报「按钮」。

## 证据与边界
> "All interactive elements should have an accessible name so they can be interpreted and communicated in assistive technologies." —— p.166

边界：可见文字与 aria-label 二选一时，原书倾向前者（p.166），但没有说后者错；要注意 aria-label 会覆盖元素内的可见文字（p.168），两套名字写得不一致时，读屏念的和眼睛看到的是两回事。
