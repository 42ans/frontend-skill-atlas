---
id: FLUENT-25
type: principle
stance: constraint
title: 主题与对比度该由令牌层负责
summary: 浅色深色高对比品牌四套，由令牌统一兜住
domain: system
scope: [web]
platform: fluent
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Design tokens / Overview"
    relation: quote
    note: 令牌覆盖四套系统主题并保证颜色对比度
    clause: "Design tokens / Theming"
    url: "https://fluent2.microsoft.design/design-tokens/"
  - ref: fluent2
    loc: "Design tokens / Overview"
    relation: quote
    note: 令牌的目的之一是不硬编码像素与色值
    clause: "Design tokens / Overview"
    url: "https://fluent2.microsoft.design/design-tokens/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

令牌要支持操作系统的浅色、深色、高对比与品牌主题，并保证足够的颜色对比度。

## 为什么

原文把两件事并列写成令牌的职责：一是覆盖这四类系统主题，二是确保足够的颜色对比；同一页又把「不硬编码像素与十六进制色值」作为令牌存在的理由。两处都没有展开实现方式。

## 体征

组件里散落着 `#0078d4` 与 `padding: 12px`；系统切到高对比模式，控件边框消失、禁用态与可用态糊成一片；品牌换主色时要全库搜索替换，替换完还剩几处漏网；深色主题是新加的一套组件，不是同一套组件换映射。

## 修复

把颜色与尺寸收敛到令牌层，四套主题各出一份映射，组件只引用令牌；高对比映射要单独校对比度，不能直接把浅色映射套过去。组件里不再出现 hex 与魔法数。

## 正例反例

正例：按钮背景写 `var(--color-brand-background)`，四套主题各自给值。反例：按钮里写死 `#0f6cbd`，深色主题上线后单独给它写一个 `.dark` 覆盖类。

## 证据与边界

> "our tokens support OS theming for light, dark, high-contrast, and branded elements, as well as ensure sufficient color contrast" —— Design tokens / Theming

> "without hardcoding pixels and hex codes" —— Design tokens / Overview

边界：原文说的是 Fluent 自己的令牌具备这些能力，没有规定令牌要分几级、怎么命名——本条不替它补三级结构。四套主题里高对比的具体阈值原文未给，只说要足够；对比下限的通用门槛见 RU-CL-05 与 FLUENT-23。深色主题下调色板的做法见 FLUENT-24。
