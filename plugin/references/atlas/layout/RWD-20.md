---
id: RWD-20
type: rule
stance: suggestion
title: 不预设设备能力
summary: 移动优先的模板不对任何设备作假设
domain: layout
scope: []
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: responsive-web-design
    loc: "p.133 / Ch.5 Becoming Responsive"
    relation: quote
    note: 既不假设设备，也不假设浏览器
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
用「移动优先」构建的模板，既保证内容可访问，也不对渲染它的设备或浏览器能力作任何假设。

## 为什么
书的说法是：这种移动优先的响应式模板构建方式，确保内容有更好的可访问性，同时不对设备或浏览器能力作假设（p.133）。判据在于：默认样式必须是最保守、最不依赖能力的那一版。

## 体征
基础样式依赖 `:hover`、`position: sticky` 或 JS 才有内容；没有 JS 时页面空白；老浏览器里布局解体。

## 修复
基础样式用最保守的能力（普通流式布局 + 语义 HTML），增强效果放到 `@supports` 或能力查询里；关键内容不依赖 JS 与悬停。

## 正例反例
正例：无 JS、无悬停时内容与导航仍然可用。
反例：基础样式里就用 `display: grid` 且无回退，再把关键内容交给 JS 注入。

## 证据与边界
> "This “mobile first” approach to building responsive templates ensures greater accessibility to our content, but doesn’t make any assumptions about the capabilities of the device or browser rendering our design." —— p.133

边界：「不预设」针对**基础可用性**；渐进增强里的高级特性当然可以假设能力——只是不能让内容依赖它。
