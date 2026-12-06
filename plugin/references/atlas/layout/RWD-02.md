---
id: RWD-02
type: rule
stance: constraint
title: 不按设备拆分内容
summary: 为每类设备单做一套体验，是不可持续的路
domain: layout
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: responsive-web-design
    loc: "p.13 / Ch.1 Our Responsive Web"
    relation: quote
    note: 按设备分流的「优化体验」是输定的做法
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要把内容按设备拆成多套「专为某设备优化」的体验。为每类设备另做一套界面，是不可持续的——不是贵，是走不通。

## 为什么
书的判断是：把内容切碎、分散到不同的「设备优化」体验里，是一种输定的做法，至少也是不可持续的（p.13）。每多一类设备就多一套要维护、要同步、要修的内容；设备种类只会变多，这条路的分母永远在涨。

## 体征
存在两套彼此独立的页面（`m.` 子域或独立模板），内容改动要修两遍；同一功能在移动端缺一块，理由是「那边还没做」。

## 修复
一套内容、一套结构，用可伸缩布局与断点适配呈现；确需为某类设备做取舍时，改的是**呈现**而不是**内容集合**。

## 正例反例
正例：同一份 HTML，窄屏隐藏次要列、宽屏并排展示。
反例：移动站与桌面站各一套模板，各自维护各自的文案。

## 证据与边界
> "But I do think fragmenting our content across different “device-optimized” experiences is a losing proposition, or at least an unsustainable one." —— p.13

边界：这条不反对为特定场景做定制入口（如离线包、App 原生界面），反对的是把**内容**按设备分叉成几份来源。
