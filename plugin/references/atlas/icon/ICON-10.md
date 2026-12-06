---
id: ICON-10
type: principle
stance: suggestion
title: 图标可以比文字大几像素
summary: 图标不必与字号等大，大几像素反而更清楚
domain: icon
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.71 / Ch.5 Sizing"
    relation: quote
    note: 图标尺寸不必与文字完全相同
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
图标与文字并排时，两者的尺寸要一起定：图标不必与字号等大，等大往往让它偏小，可以比文字大几像素。

## 为什么
原书说文字大小会影响图标大小，要选一个对两者都成立的尺寸；它特意说明「不必完全一样大，一样大可能让图标太小」，并举 Dribbble 的图标就比文字大几像素（p.71）。

## 体征
小字标签旁的图标和字同高，笔画挤成一团；或者反过来，图标明显大过文字，压住了标签。

## 修复
先定文字字号，再把图标放大到「够清楚、但不明显大于文字」为止；原书只给方向（just a few pixels larger），常见做法是比字号大 2–4px（应用值，非原书）。

## 正例反例
正例：图标比标签字号略大，读起来仍是一组（示例 14px 文字配 16px 图标，应用值，非原书）。
反例：图标与字号同高，小字旁的图标糊成一团。

## 证据与边界
> "you may want to specify a size that works for both" —— p.71
> "it may make the icon too small" —— p.71

边界：原书针对「图标 + 文字标签」并排的场景；纯图标按钮、图标与多行文字混排不在其内。它没给具体差值，只说 a few pixels。
