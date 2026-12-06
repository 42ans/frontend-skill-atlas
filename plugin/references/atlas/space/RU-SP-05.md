---
id: RU-SP-05
type: technique
stance: suggestion
title: 以 16px 为基准长出整条尺度
summary: 间距与尺寸从 16px 的因数与倍数里派出来
domain: space
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.72 / Ch.3 Layout and Spacing"
    relation: quote
    note: 原书选 16px 作基准值，因它好除
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
16px 是个很好的起点，因为它能被整除得很漂亮。

## 为什么
原书的因果有两条：16px 好除；它又正好是各大浏览器的默认字号（p.72）。同页给出的做法是从一个合理的基准值出发，用它的因数与倍数生成整条尺度。

## 体征
尺度表是一串随手值（13 / 18 / 22 / 30），彼此没有倍数关系；组件宽度出现 137px、219px 这类数；间距值是 13px、17px、27px。

## 修复
以 16 为基准，只用它的因数和倍数建表：4 / 8 / 16 / 32 / 48 / 64（除 16 外，各档为应用值，非原书）；之后所有 padding、margin、gap、宽高都从这张表里取，不再出现 13、18、30 这类值。

## 正例反例
正例：间距只取 4 / 8 / 16 / 32 / 48。
反例：间距出现 10 / 15 / 22 / 35，各自看着都还行，合起来没有秩序。

## 证据与边界
> "16px is a great number to start with because it divides nicely" —— p.72

原书说的是「很好的起点」，不是唯一正确答案：项目已有 8px 基准或设计系统给定 4 的倍数时，沿用既有基准比换基准更重要。基准值只管间距与尺寸，不约束字号阶梯。
