---
id: RU-TY-05
type: technique
stance: suggestion
title: 混排字号按基线对齐
summary: 混排不同字号时优先按基线对齐；字号差大时居中未必难看
domain: typography
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.119 / Baseline, not center"
    relation: quote
    note: 按基线对齐，用到眼睛已有的参照
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

在同一行里混用不同字号时，优先按字母基线对齐；字号差距大时，垂直居中未必难看。

## 为什么

原书：基线是眼睛本来就在用的对齐参照，按它对齐得到的画面比居中后错开基线的两段文字更简单、更干净。

## 体征

卡片左上大标题配右上小操作链接，容器用 `align-items: center`，小字的视觉重心浮在大字中线附近，两段文字像没坐在同一条线上；字号越接近，这种错位越刺眼。

## 修复

把行容器从 `align-items: center` 改成 `align-items: baseline`；行内元素用 `vertical-align: baseline`。图标这类没有基线的元素单独对齐，不要拖累文字行。

## 正例反例

- 正例：flex 行 `align-items: baseline`，24px 标题与 13px 操作链接坐在同一条线上。
- 反例：`align-items: center` 配 24px 与 13px，小字比大字高出一截，看起来像两个不同的块拼在一起。

## 证据与边界

> "A better approach is to align mixed font sizes by their baseline" —— p.119
> "often won’t look bad enough to catch your attention" —— p.119

限定：原书自己说字号差得多时居中往往还不至于难看到引起注意，问题在字号接近时才明显；它也只谈同一行内的混排字号，没有要求所有行内元素一律基线对齐（带背景的标签、按钮在多数组件体系里仍按盒子对齐）。
