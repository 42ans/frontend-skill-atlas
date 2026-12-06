---
id: SOC-12
type: rule
stance: constraint
title: 举报入口逐条可用，但不铺满
summary: 举报收进每条的溢出菜单，不占一行
domain: component
scope: [web]
platform: web
severity: P2
detect: render
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.525 / Ch.15 Good Cop, Bad Cop"
    relation: quote
    note: 每条都能举报，但不能铺满屏幕
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

颗粒度很细的内容流里，举报入口必须逐条可用，但不能让屏幕上铺满一行行「举报」链接或小旗子。

## 为什么

原书把这两条并写在一起：既要每条都能举报，又不能压过内容本身。它没有在这句里给做法，但紧接着把入口写成链接（可选图标），提示了它属于每条的次要操作。

## 体征

每条动态下面跟一行「赞 · 评论 · 分享 · 举报」，一屏出现很多次「举报」，正文与作者反而被挤掉。

## 修复

把举报放进每条内容的「⋯」溢出菜单，列表里只保留一个「⋯」，点开才有「举报」；详情页可以保留文字链接，图标不能单独出现。

## 正例反例

正例：时间线每条右下角一个「⋯」，展开有「举报」和「不感兴趣」。
反例：每条回复末尾都挂一个红色小旗图标。

## 证据与边界

> "the Report Abuse affordance must be made available individually for each item, without overwhelming the screen" —— p.525

边界：书说的是「高度颗粒化的内容」，例如一屏多条短动态；长文页把举报写在页尾仍然合适。入口可以更隐蔽，但不能退化成一个全站表单。
