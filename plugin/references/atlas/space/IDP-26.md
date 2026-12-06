---
id: IDP-26
type: technique
stance: suggestion
title: 垂直间距以正文行高为基数
summary: 段落之间的空隙取行高的倍数，别随手写像素
domain: space
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.103 / Vertical spacing"
    relation: quote
    note: 至少把正文行高当作垂直间距的基数
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

垂直方向的间距以正文行高为基数来取（1×、1.5×、2× 这样），不要写一个与行高无关的像素值。

## 为什么

行高是读者已经在感受的节奏单位；间距从它派生，段落才读得出「同一段」与「换了一段」。原话只说「至少以行高为基准」，倍数没给。

## 体征

正文 `line-height: 1.6`（约 26px）而段落间距写 `margin: 12px`，换段几乎看不出来；卡片内边距 15px、20px、24px 混用，没有一个来自行高。

## 修复

把行高提成一个变量（如 `--lh: 1.6` → 26px），垂直间距全部取它的倍数；比行高小的间距只用于紧贴的元素（图标与文字）。（倍数为应用值，非原书）

## 正例反例

正例：`--gap: calc(var(--lh) * 1rem * 1.5)`，段间 1.5×、块间 3×。
反例：段间 16px、块间 40px、卡片内 18px——三个数互不相干。

## 证据与边界

> "it’s good practice to at least use your paragraph line height as a basis for vertical spacing" —— p.103

边界：针对以正文为主的版面（文章、文档、设置页）。仪表盘这类由固定尺寸组件拼成的界面，间距基准跟着组件尺寸走，不必强行回到行高。
