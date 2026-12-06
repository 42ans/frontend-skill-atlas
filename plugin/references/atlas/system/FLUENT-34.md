---
id: FLUENT-34
type: principle
stance: suggestion
title: 八成的界面复用平台原生件
summary: 把省下的力气留给有签名感的少数体验
domain: system
scope: [web]
platform: fluent
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Design principles / Platform adaptation"
    relation: quote
    note: 八成复用原生组件与模式，余力投给签名体验
    clause: "Design principles / Platform adaptation"
    url: "https://fluent2.microsoft.design/design-principles/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

界面大约八成复用平台原生的组件与模式，把精力集中到少数有签名感的体验上。

## 为什么

原文把比例与代价写在同一句：复用是为了把力气换成 signature experiences，而不是为了省事本身。它没有解释八成怎么统计，也没区分桌面与移动。

## 体征

连系统菜单、文件选择器、滚动条都要重画；自绘的下拉与日期选择器在平台升级后逐个坏掉；一屏里每个控件都有定制外观，真正该被记住的首页反而没人打磨。

## 修复

先盘点自绘控件，能换回原生组件的换回去（表单控件、菜单、对话框优先）；把省下的预算集中到一两个签名交互上，让它们明显不同于平台默认。

## 正例反例

正例：设置页全用原生控件，首页的数据看板自己设计。反例：连确认对话框都自绘，首页却是模板改色。

## 证据与边界

> "reuse native platform components and patterns 80% of the time, focusing our energy on signature experiences instead." —— Design principles / Platform adaptation

边界：八成本身是原文给的粗比例，不是验收线；它没说什么算「原生」、也没给可以自绘的清单。这条是原则层的取舍，不能反过来当成「自绘一律禁止」。与组件库治理相关的条目见 ATOM-03、ATOM-15。
