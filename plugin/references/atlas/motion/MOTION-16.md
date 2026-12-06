---
id: MOTION-16
type: rule
stance: constraint
title: 只动高性能属性
summary: 优先只动 opacity、scale、rotation、transform 位移
domain: motion
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: designing-interface-animation
    loc: "p.77 / Animate the Most Efficient Properties"
    relation: quote
    note: 浏览器最擅长动画化的四类属性
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
浏览器最擅长动的属性是 opacity、scale、rotation，以及用 transform 做的位移；动效应当尽量只用这几类。

## 为什么
书把性能列为经典十二原则里没有、但 Web 上极要紧的一条：再精心的设计也会被卡顿抵消（p.77）。属性不同，浏览器在幕后要做的步骤数不同，清单内这几类开销最小（p.77）。

## 体征
动的是 width、height、top、left、margin 或 box-shadow：列表展开时整页文字跟着重排、明显掉帧；滚动到同一屏时有可感知的顿挫。

## 修复
把动 left/top 改成动 `transform: translate()`；把动 width/height 改成 `transform: scale()`；除遮罩与颜色之外的外观变化尽量换成 opacity 叠层。确需动清单外的属性，先查它的渲染代价（p.77 末尾指向 csstriggers.com）。

## 正例反例
正例：抽屉用 `translateX` 移动，整页没有重排。
反例：抽屉用 `left: -320px` 到 `left: 0` 来动，展开时整页列表跟着重排。

## 证据与边界
> "Browsers are particularly efficient at animating opacity, scale, rotation, and position (when done with transforms)." —— p.77
> "Stick to these properties to set your animations up for the best performance results from the start." —— p.77

边界：书没有禁止清单外的属性，只要求先查代价（p.77）；「stick to these properties」是默认选择，不是绝对禁令。这条在低端设备、长列表和同时动很多元素时最先暴露。
