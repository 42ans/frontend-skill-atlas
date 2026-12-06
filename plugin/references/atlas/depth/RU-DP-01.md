---
id: RU-DP-01
type: technique
stance: suggestion
title: 凸起件上边缘提亮、下方压暗
summary: 模拟顶光：上边缘用手挑的亮色，下方加小范围带垂直偏移的暗影
domain: depth
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.176 / Emulate a light source"
    relation: quote
    note: 顶光：上边缘提亮，下方留一小道暗影
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

要让元素看起来从页面上浮起，就按顶光打光：上边缘比正面略亮，元素下方有一小片被自己挡住光的暗影。

## 为什么

原书：顶边朝向天空所以受光更多、更亮，底边背光所以更暗；只有凸起的面才可能这样受光，于是大脑把它读作凸起。

## 体征

按钮、卡片只有一层四散的 drop-shadow，没有上边缘的亮线：看起来像贴上去的色块，而不是压在上面的一枚实体。

## 修复

加 `inset 0 1px 0` 的顶部亮线（或用 1px 顶部边框），亮色由底色手调、不要叠半透明白；再加 `0 1px 2px` 的小暗影，只落在下方，模糊半径控制在两三像素。（这组阴影数值是应用值，非原书）

## 正例反例

- 正例：`box-shadow: inset 0 1px 0 hsl(220 20% 78%), 0 1px 2px rgba(0,0,0,.15)`。
- 反例：`box-shadow: 0 0 20px rgba(0,0,0,.2)` 四散铺开，顶部也发暗，按钮反而像凹进去。

## 证据与边界

> "usually using a top border or an inset box shadow with a slight vertical offset" —— p.176
> "adding a small dark box shadow with a slight vertical offset" —— p.176

限定：原书写的是 usually，这是常见做法而非唯一解；同页还要求亮色手挑（半透明白会把底色饱和度抽掉），并提醒模糊别过头——几像素就够，过度拟真会让界面变脏（p.179）。
