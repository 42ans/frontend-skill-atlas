---
id: RWD-06
type: rule
stance: constraint
title: 百分比内边距的除数是元素自身宽度
summary: 内边距算自己，外边距算容器
domain: layout
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: responsive-web-design
    loc: "p.42 / Ch.2 The Flexible Grid"
    relation: quote
    note: 盒模型决定了百分比内边距的 context 是元素自身宽度
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
用百分比设置元素内边距时，比例的分母（context）是**元素自身的宽度**，不是它容器的宽度。百分比外边距的分母才是容器宽度。

## 为什么
书给的理由来自盒模型：内边距描述的是盒子自身宽度的一部分，所以算它自己的宽度才说得通（p.42）。把容器宽度当分母，元素越窄偏差越大——在小屏上会放大成一整圈的错位。

## 体征
按容器宽度算出 5% 内边距后，窄列里内边距看起来远大于预期；同一组件在不同列宽下内边距比例不一致。

## 修复
算内边距时以元素自身宽度为分母；算外边距时以容器宽度为分母。不确定就先用百分比试算两种分母，看哪一种随容器保持视觉比例。

## 正例反例
正例：卡片自身 300px 宽，5% 内边距 = 15px，与卡片比例绑定。
反例：拿 1200px 容器算 5% 当卡片内边距，得到 60px，撑爆窄卡片。

## 证据与边界
> "When setting flexible padding on an element, your context is the width of the element itself." —— p.42

边界：这是 CSS 百分比解析的规则转述，不是设计倾向；用 `padding: 0 5%` 与 `margin: 0 5%` 时分母不同，混用一处就错一处。
