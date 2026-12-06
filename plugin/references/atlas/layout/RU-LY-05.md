---
id: RU-LY-05
type: rule
stance: constraint
title: 百分比只给确实要缩放的东西
summary: 不要用百分比定尺寸，除非它真的该随容器缩放
domain: layout
scope: [web]
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.87 / Ch.3 Layout and Spacing"
    relation: quote
    note: 原书要求想清楚是否真要让该元素缩放
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要用百分比给元素定尺寸，除非你确实希望它跟着一起缩放。

## 为什么
原书在讲栅格时给出的判断是：栅格本质就是把元素宽度变成流体百分比，而流体的东西在容器变化时会一起变（p.84–86）。p.87 把这条收成一句可用的话，原书未再展开。

## 体征
同一个按钮、头像或徽标，在窄容器里变小、在大容器里被拉长；同一个组件放进两个不同宽度的卡片后尺寸不一致；图标被 width: 12% 这类写法拉成非方形。

## 修复
把组件内部的 width: 50%、height: 100% 改成固定值或让内容撑开（padding + 内容宽）；百分比只留给外层容器、图片、进度条这类本来就要跟着容器走的元素。

## 正例反例
正例：按钮宽度由水平 padding 和文字撑开，卡片内部不用百分比定尺寸。
反例：头像 width: 12%，在侧栏和主内容区里显示成两个不同大小。

## 证据与边界
> "don’t use percentages to size something unless you actually want it to scale" —— p.87

这条约束的是「组件内部的定尺寸」，不是禁止用百分比做布局。真正需要流体的东西——进度条、图表容器、图片、地图——本来就要随容器缩放，不受此限。判断标准是意图：能说出「我要它跟着变」，就可以用。
