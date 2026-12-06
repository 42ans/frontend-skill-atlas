---
id: SOC-04
type: rule
stance: constraint
title: 在场状态别用交通灯三色
summary: 红绿黄对不上四种在场状态
domain: color
scope: [web]
platform: web
severity: P1
detect: render
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.197 / Ch.5 Here We Are Now"
    relation: quote
    note: 三色映射不对应在场状态
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

在场状态不要用红、绿、黄三色去区分：可用能对上「行」，而忙、离线、闲置三种都等于「停」，三色四态从一开始就错位。

## 为什么

原书给了明确判据：绿能对上 Go，但 Busy、Offline、Idle 三种都等价于 Stop（红），没有一种能自然对上「缓行」的黄，所以三色再常见也不合用。

## 体征

绿点在线、黄点离开、红点离线，于是「忙」和「离开」分不出来，成员把黄点读成警告；色觉障碍或灰度显示下，三个圆点长得一模一样。

## 修复

改成一小组一致的图标配文字（在线 / 忙 / 离开 / 离线），颜色只作辅助；同一状态在全站用同一个图标。

## 正例反例

正例：头像角标是一个固定的「忙」图标，悬停出「忙 · 勿扰」。
反例：头像下面三个小圆点，绿黄红分别代表在线、离开、离线。

## 证据与边界

> "Studies show that traffic-light colors (red, green, amber) don’t map well to these choices" —— p.197

边界：书反对的是用三色编码这些状态，不是禁止用颜色；同页要求为三态（含闲置则四态）配一套一致的图标，颜色可以留作辅助编码。只有两态的产品不受这条约束。
