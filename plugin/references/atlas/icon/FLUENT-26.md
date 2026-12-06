---
id: FLUENT-26
type: rule
stance: constraint
title: 小图标只表意，不当点击目标
summary: 小图标可以传意或强调，但不能拿来点
domain: icon
scope: [web]
platform: fluent
severity: P1
detect: render
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Iconography / Size and interaction"
    relation: quote
    note: 小图标允许表意，但不再承担交互
    clause: "Iconography / Size and interaction"
    url: "https://fluent2.microsoft.design/iconography/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

较小的图标可以用来传达信息或强化概念，但不应被用作交互元素。

## 为什么

原文把两类用途分得很干脆：传达信息、强化概念可以，「用于交互」被 should not 排除。它没有给「较小」的尺寸阈值，也没有说替代方案该多大。

## 体征

16px 的齿轮图标自己当设置入口，四周没有按钮容器；工具栏排着一串 12–16px 图标，功能只能靠悬停提示猜；触屏上手指按下去同时压住两三个图标；图标的可点区域就是图形本身，边缘没有余量。

## 修复

需要图标表意的可点位置，把图标放进按钮，让按钮本体达到最小可点尺寸（阈值见 WCAG-01）；独立入口改成文字按钮或「图标 + 文字」。图标留在按钮里只负责画，不负责命中。

## 正例反例

正例：32×32 的图标按钮，里面一个 16px 齿轮，命中区是整个按钮。反例：一个 16px 齿轮加 `onClick`，命中区就是那 256 个像素。

## 证据与边界

> "Smaller icons can give information or reinforce an idea, but should not be used for interaction." —— Iconography / Size and interaction

边界：原文没有定义「较小」是多少像素，也没说小图标配在多小的按钮里才算合规；本条不补数。它管的是图标本身能不能当命中目标，不涉及图标与文字并排时的尺寸比例（见 ICON-10），也不涉及可点目标的最小尺寸（见 WCAG-01）。大图标配文字仍属正常做法。
