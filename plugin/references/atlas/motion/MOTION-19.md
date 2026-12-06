---
id: MOTION-19
type: rule
stance: constraint
title: 别要求同时追踪两处运动
summary: 人盯不住屏幕两端各自运动的两样东西
domain: motion
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: animation-at-work
    loc: "p.19"
    relation: quote
    note: 并行追踪与周边视野颜色变化都不可靠
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不能要求用户同时盯住屏幕两端各自独立运动的两样东西；也不要把关键信息只寄在周边视野的颜色变化上。这两件事在知觉上不成立，不是「不够醒目」的问题。

## 为什么
书把两条限制并列写出来：人无法同时聚焦在屏幕两侧各自独立运动的对象上；对发生在周边视野里的颜色变化，人也更不容易注意到。见 p.19。所以「两边同时动起来提醒」这种设计，等于假设了一种不存在的注意力。

## 体征
左边 toast 滑入的同时右边一个数字在跳；用户在表单中段操作，错误却只在侧边栏以颜色变化提示；事后问用户，两处都没看见。

## 修复
同一时刻只让一处动；确实需要并发的第二处，改成静止的高对比标记（图标、边框、文案）；关键提示不要只靠周边视野的色相变化。

## 正例反例
正例：错误只出现在当前字段下方，并附文案与图标。
反例：提交失败时侧边栏整体变红、同时顶部弹出一条 toast。

## 证据与边界
> "a person cannot focus on two independently moving objects on opposite sides of a screen at the same time" —— p.19

边界：「两端」是相对视野而言，不是像素距离——没有可施工的数值。这条也不禁止一个区域内多点联动（例如同一次形变的多个部分）。
