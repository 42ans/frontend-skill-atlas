---
id: RU-DP-02
type: technique
stance: suggestion
title: 凹陷件方向与凸起相反
summary: 输入框这类凹陷件：下边缘提亮，顶部加正偏移的暗内阴影
domain: depth
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.177 / Emulate a light source"
    relation: quote
    note: 凹陷：底部唇边提亮，顶部加暗内阴影（p.177–178）
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

要让元素看起来凹进页面，就把光反过来用：下边缘更亮，顶部有一片挡住光的暗影。

## 为什么

原书：稍微低头看屏幕时只能看到凹槽的底唇，它朝向天空所以更亮；上方的唇边挡住了光，所以凹槽最里面（靠上）最暗。

## 体征

输入框套用了和按钮同方向的阴影（下方暗、上方亮），于是输入框看起来和按钮一样凸起，两类控件抢同一层。

## 修复

下边缘用 1px 底部亮线或负垂直偏移的内阴影；顶部加 `inset 0 1px 2px` 的暗内阴影（正垂直偏移）。原书在这类凹陷件上没有用深色外阴影；若要加，别和凹陷方向打架。（这组阴影数值是应用值，非原书）

## 正例反例

- 正例：`input { box-shadow: inset 0 1px 2px rgba(0,0,0,.08), inset 0 -1px 0 hsl(220 20% 90%) }`。
- 反例：输入框直接复用按钮的 `0 1px 2px` 外阴影，看着比周围高一层，用户分不清哪里可以点。

## 证据与边界

> "give that edge a slightly lighter color using a bottom border or inset shadow with a negative vertical offset" —— p.177
> "add a small dark inset box shadow with a slight positive vertical offset" —— p.178

限定：原书把这套做法给的是 well、输入框、复选框这类本来就要凹进去的元件；它没说所有容器都该凹陷，也没说凹陷件不能同时带外阴影做抬升。
