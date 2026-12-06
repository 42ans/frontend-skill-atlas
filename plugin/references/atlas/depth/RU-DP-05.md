---
id: RU-DP-05
type: principle
stance: suggestion
title: 同色系里浅色显近、深色显远
summary: 同色系中调浅即前移，调深即后退
domain: depth
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.191"
    relation: quote
    note: 浅色显得更近，深色显得更远
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
同一色系里，更浅的物体显得离我们更近，更深的显得更远。

## 为什么
原书未展开；笔记只记了这条知觉对应。

## 体征
一排同色卡片里，想让某张退后却把它调浅了，结果它比主内容还抢前；真正浮起的那张反而和背景糊在一起。

## 修复
把要后退的层从浅色改到同色系更深一档，把要浮起的层改浅一档；明度差比阴影更早被看见。

## 正例反例
正例：页面底 #f3f4f6、卡片 #ffffff，卡片自然浮起；反例：抽屉面板做得比页面底更浅，看着比内容还靠前。

## 证据与边界
> "lighter objects feel closer to us and darker objects feel further away" —— p.191

边界：原书限定「同一色系」。跨色相时还要看饱和度与色相，浅色不一定就近；需要精确层级的场合，仍要配合阴影与遮挡关系。
