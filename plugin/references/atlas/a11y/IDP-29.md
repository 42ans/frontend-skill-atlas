---
id: IDP-29
type: rule
stance: constraint
title: 行内链接不能只靠颜色区分
summary: 正文链接除颜色外还要有下划线等非颜色线索
domain: a11y
scope: [web, reading]
platform: any
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.59"
    relation: quote
    note: 只靠颜色区分链接，部分读者挑不出来
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
正文里的行内链接，不能只靠颜色与周围文字区分。

## 为什么
只用颜色区分行内链接，一部分读者就无法把它从周围文字里辨认出来。

## 体征
一段正文中链接是蓝色、其余是黑色，链接既无下划线也无字重差异；把截图转成灰度，链接和正文完全分不出来。

## 修复
把行内链接从「只有 color 不同」改到「color + text-decoration: underline」；下划线是最小修复，也可用加粗或底色替代。

## 正例反例
正例：蓝色文字加下划线，悬停时下划线加粗。
反例：`a { color: #2563eb; text-decoration: none }` 埋在黑色正文里。

## 证据与边界
> "By differentiating inline links by color alone, some readers will not be able to pick them out from the surrounding text" —— p.59

边界：这条针对正文里的行内链接；导航、按钮本来就有形状和位置，不在其内。下划线是最小修复而非唯一解，加粗、底色、链接图标同样能让链接不靠颜色。
