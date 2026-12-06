---
id: MOTION-09
type: rule
stance: constraint
title: 默认的 ease 要显式覆盖
summary: 不写缓动，CSS 会套默认 ease，那不是你的选择
domain: motion
scope: [web]
platform: web
severity: P2
detect: scanner
source_tier: book
evidence:
  - ref: designing-interface-animation
    loc: "p.55 / Slow In and Slow Out"
    relation: quote
    note: 不指定缓动时套用的默认值，未必是想用的那条
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不给动画或过渡指定缓动，CSS 会替你套上默认的 ease；那不一定是你想给这条动效的曲线。

## 为什么
书在讲慢入慢出时点出这个坑：不选 timing function，浏览器默认给 `ease`，而 `ease` 本身就是慢入慢出的一个变体（p.54–55）。所以「没写」不会显得难看，只会显得不是你选的。书提醒的正是：要知道工具在什么时候替你做了决定。

## 体征
样式表里只有 `transition: transform .3s`，没有 timing-function；设计稿或原型标注的是 Ease Out，实现出来却是默认曲线。全站动效共享同一条没人声明过的缓动。

## 修复
给每条 transition / animation 显式写 timing-function，并注明它取自项目的缓动清单（见 MOTION-07）；不要靠省略去「继承」浏览器默认。

## 正例反例
正例：`transition: transform 250ms ease-out;`
反例：`transition: transform 250ms;`，缓动由浏览器决定。

## 证据与边界
> "And this default is a variation of slow in and slow out." —— p.55
> "Of course, that may not be the slow in and slow out that you want for your animation" —— p.55

边界：书只是把这个默认值讲出来，并没有下「禁止依赖默认 ease」的结论。本条定为 P2，是因为它可被脚本检出、且几乎总是无意的遗漏，而不是因为书把它当错误。
