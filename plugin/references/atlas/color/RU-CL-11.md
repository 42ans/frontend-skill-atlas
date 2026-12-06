---
id: RU-CL-11
type: technique
stance: suggestion
title: 彩色底上让文字接近底色
summary: 彩色背景上靠同色相近底色做层级，别用浅灰
domain: color
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.43"
    relation: quote
    note: 文字靠近底色才做出层级
  - ref: refactoring-ui
    loc: "p.44"
    relation: quote
    note: 同色相再调饱和度与明度
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
在彩色背景上制造层级，靠的是让文字颜色更接近背景色，而不是给它换一个浅灰。

## 为什么
p.44 的补充给了做法：选一个同色相的颜色，再调饱和度与明度，直到对比降下来又不显褪色。中性灰是为白底准备的，放在彩色底上会发灰发脏。

## 体征
彩色 banner 上的次级文字用了 #9ca3af，看着像蒙了一层灰，和底色的色相打架；同一段文字换成同色相浅一档，立刻服帖。

## 修复
把次级文字从「中性灰」改成「背景色同色相、明度更接近的一支」：固定色相，调明度或饱和度，直到对比降下来但仍过得了可读性。

## 正例反例
正例：深蓝底上的说明文字用浅蓝；反例：不管底下什么色，次级文字统一 #6b7280。

## 证据与边界
> "Making the text closer to the background color is what actually helps create hierarchy" —— p.43
> "Choose a color with the same hue, and adjust the saturation and lightness until it looks right to you" —— p.44

边界：前提是背景有颜色；白底、灰底上仍可用中性灰。接近底色不等于可以低于对比门槛，正文可读性仍是底线。
