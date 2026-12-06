---
id: ETS-04
type: rule
stance: constraint
title: 字号阶梯必须收敛
summary: 少而相关的一组尺度，胜过满屏随手取的中间值
domain: typography
scope: []
platform: any
severity: P2
detect: scanner
source_tier: book
evidence:
  - ref: the-elements-of-typographic-style
    loc: "p.45 / Harmony & Counterpoint"
    relation: quote
    note: 开始时只用一组有限而彼此相关的字号
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
全站字号应当取自一套少而彼此相关的尺度，不要为每个位置随手取一个中间值。尺度越杂乱，层级差异越无法被稳定感知。

## 为什么
书的建议是：可以用老尺子，也可以自己造新尺子，但一开始要限制在「一组有限而彼此相关的间隔」里（p.45）。16、17、18、19 这样每档都差一格，读者分辨不出层级；而 16、20、25 这样成比例，差异才立得住。

## 体征
样式表里字号有二十多个不同值；相邻层级只差 1–2px；同一个「副标题」在不同页面是三档不同字号。

## 修复
定 5–7 档成比例的字号（模数式或成倍数），其余用完即弃；新增一档必须先删一档或改比例，不允许就地插值。

## 正例反例
正例：14 / 16 / 20 / 25 / 32，阶级差可见。
反例：14 / 15 / 16 / 17 / 18 / 19 / 20，层级糊成一片。

## 证据与边界
> "Use the old familiar scale, or use new scales of your own devising, but limit yourself, at first, to a modest set of distinct and related intervals." —— p.45

边界：「先」收敛——书里的 at first 给了余地：等规律稳定再扩。需要与像素栅格严格对齐的项目可以保留更细阶梯，但要成体系，而不是随手。
