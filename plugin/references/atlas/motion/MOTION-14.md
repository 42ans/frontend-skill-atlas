---
id: MOTION-14
type: rule
stance: constraint
title: 屏幕闪烁不超过每秒三次
summary: 闪烁超过每秒三次可能诱发癫痫
domain: motion
scope: [web]
platform: web
severity: P0
detect: judgment
source_tier: book
evidence:
  - ref: designing-interface-animation
    loc: "p.239 / The WCAG on Animation"
    relation: quote
    note: 书转引 WCAG 的闪烁频率上限
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
屏幕闪烁不超过每秒三次；超过这个阈值，有可能诱发癫痫。

## 为什么
这是 WCAG 两条动效建议之一（书在 p.239 转引）。书补充：哪怕只有一部分屏幕在闪也可能触发（p.239–240），而快速的背景色硬切在用户眼里就是闪。

## 体征
背景色在几百毫秒内硬切两三种颜色；频闪式的霓虹或「脉冲」强调每秒来回三四次；或一段接一段的快速切换画面。

## 修复
把闪烁频率降到每秒三次以下；降不下来的，改用交叉淡入代替硬切（p.237 的建议），并在动画出现前给出闪烁警告。

## 正例反例
正例：状态变化用 200ms 交叉淡入，没有明暗闪烁。
反例：促销 banner 每秒闪四次底色。

## 证据与边界
> "Don’t flash the screen more than three times a second." —— p.239

边界：书里有两处说法——p.239 引 WCAG 写「每秒三次」，p.237 的正文写的是「每秒两次」。本条按 p.239 写，两处不一致，本条不作裁决，也不替书选一个数。
