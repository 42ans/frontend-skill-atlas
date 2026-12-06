---
id: RU-CL-12
type: principle
stance: suggestion
title: 高保真阶段也先别引入颜色
summary: 新功能先做灰度稿，颜色留到结构定稿后
domain: color
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.12"
    relation: quote
    note: 高保真阶段也要克制，别急着上色
  - ref: refactoring-ui
    loc: "p.13"
    relation: quote
    note: 灰度逼你用间距、对比、大小
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
即使已经准备把想法做成更高保真的稿子，也要克制，先不要引入颜色。

## 为什么
p.13 给了理由：用灰度做设计，会被迫用间距、对比和大小来完成全部重活。

## 体征
新功能第一稿就带着品牌色、渐变和彩色图标，层级其实全压在颜色上；把颜色一关，整页立刻平掉，分不出主次。

## 修复
把第一轮稿从「彩色高保真」改成「灰度稿」：层级只用间距、字号、字重和明度差拉出来，颜色等结构定稿后再加。

## 正例反例
正例：先出灰度版，靠三档字号与两档灰分出层级；反例：一上来就配色卡、渐变和彩色插画。

## 证据与边界
> "Even when you’re ready to refine an idea in higher fidelity, resist the temptation to introduce color right away." —— p.12
> "By designing in grayscale, you’re forced to use spacing, contrast, and size to do all of the heavy lifting." —— p.13

边界：原文是 resist the temptation（克制），不是禁止。已有设计系统的成熟产品直接沿用既有颜色，不违背这条；它管的是「新功能、早期」阶段。
