---
id: SPC-01
type: technique
stance: suggestion
title: 顶边距只出现在相邻元素之间
summary: 上边距只加在相邻元素之间，容器首尾不留多余空隙
domain: space
scope: [web]
platform: web
detect: render
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.103 / 顶边距只加在相邻元素间"
    relation: quote
    note: 用相邻兄弟选择器，使顶边距只出现在前后相邻的元素之间
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

上边距只加在相邻的兄弟元素之间，容器首尾不产生额外空隙。

## 为什么

原书用相邻兄弟选择器把 top margin 限制在两个元素之间，于是第一项贴容器顶、最后一项贴容器底。作者的理由是间距规则只表达「两项之间」，整块布局的高度才可预测。

## 体征

- 卡片内第一个段落顶部多出半行空白，与卡片内边距叠加。
- 列表最后一项与容器底部的距离明显大于列表内部间距。
- 同一个组件放在页面顶部和页面中间，视觉高度不一样。

## 修复

改用 `.el + .el { margin-top: … }` 或 `:not(:first-child)`，容器用 padding 兜底，让首个元素的 top margin 归零；同时检查 flex/grid 容器里的 `gap` 是否已经承担了这份间距，避免两套机制叠加。

## 正例反例

正例：`.stack > * + * { margin-top: 16px }`，容器 `padding: 16px`，首尾都只有 16px。
反例：`.stack > * { margin-top: 16px }`，首项多出 16px，容器顶部变成 32px。

## 证据与边界

> "This ensures that top margins only occur between successive elements." —— p.103

边界：适用于同质元素的垂直堆叠（段落、列表、设置项）。元素之间有分隔线或卡片描边时，间距由描边与内边距决定，不必再套相邻选择器。
可检测性：需真渲染——「叠加」是计算样式与首子元素的关系，`render-check 脚本` 比对容器 padding-top 与首元素 margin-top。
