---
id: RWD-01
type: rule
stance: suggestion
title: 别把印刷式的控制搬到网页
summary: 固定版面是纸的限制，不是设计的本质
domain: layout
scope: []
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: responsive-web-design
    loc: "p.12 / Ch.1 Our Responsive Web"
    relation: quote
    note: 那种控制力来自纸张的局限
review: unreviewed
modality_check: 原文是 often desire（常在网页上也想要那种控制），描述的是倾向而非禁令；本库记为 suggestion，断言里的「不要」指「别把固定像素当控制手段」。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要把印刷式的「完全控制」照搬到网页。设计师在印刷中习惯的那种掌控，很大程度上只是纸张尺寸固定带来的产物；网页没有这个限制，应当为它的伸缩性设计。

## 为什么
书的意思是：印刷媒介里设计师所熟悉、并常在网页上也想要的那种控制，是印刷页面局限的函数（p.12）。在固定画布上能定死每一处的尺寸，是因为画布不会变；把这套搬到会变的视口上，得到的不是精确，而是脆弱。

## 体征
所有版心写死 px；设计稿只出一张桌面图；要求「像素级还原」，然后每个断点都要重做。

## 修复
先用比例与相对单位描述布局，只在必要处定上限；把「在多大范围内可读」作为验收标准，而不是「与设计稿一致」。

## 正例反例
正例：版心用 `max-width` 加百分比，列宽用栅格比例。
反例：整页用一个 1200px 的固定容器，窄屏横向滚动。

## 证据与边界
> "[t]he control which designers know in the print medium, and often desire in the web medium, is simply a function of the limitation of the printed page. We should embrace the fact that the web doesn’t have the same constraints, and design for this flexibility." —— p.12

边界：这条不是反对设计控制——栅格、比例、留白仍然要定；反对的是把**固定像素尺寸**当成控制手段。
