---
id: TYPO-08
type: principle
stance: suggestion
title: 同族两三个字重就够撑层级
summary: 不必引入第二族：同族挑两三个字重或宽度足够用
domain: typography
scope: [web]
platform: any
detect: scanner
source_tier: book
evidence:
  - ref: on-web-typography
    loc: "p.91 / Ch.4 Start with one and build outward"
    relation: quote
    note: 大家族不必全用，两三个字重已够
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

一个大家族里的字重不必全用：从中挑两三个（或再借一个宽度）就足以撑起整套层级，比引入第二款字体省事。

## 为什么

原书的因果是家族内的协调：同族自带匹配的比例与字重梯度，在同一族里改字重或宽度，等于在已经对齐设计意图的字形上做层级，不必再解决两款字体怎么配的问题。

## 体征

设计里同时开着五档字重：没人分得清中间两档的差别，组件库把 400 与 500 混用，同一层级的标题在两页里出现两种粗细，评审时被当成 bug 反复提。

## 修复

把字重收敛到三档：正文 400、次级信息 500 或 600、标题 700；其余档从系统里删掉，需要更强对比时改字号、颜色或留白，而不是再上一档字重。

## 正例反例

- 正例：全站只用 400 / 600 / 700：正文 400，导航与标签 600，h1–h3 700。
- 反例：300 到 800 六档全开，设计师在 400 与 500 之间反复权衡，最后两档在不同页面随机混用。

## 证据与边界

> "I wouldn’t recommend using all of the weights from a large family, but two or three are enough" —— p.91

原书是「不推荐全用」，不是「最多三档」；它举的 Benton Modern 家族同时提供字重、宽度与显示/正文两套光学版本，所以「两三个」里宽度与光学版本也计入。只有一款字重的品牌字体不适用，得另配或换家族。
