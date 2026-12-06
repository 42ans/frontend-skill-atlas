---
id: SPC-06
type: technique
stance: suggestion
title: 图标之间留呼吸位并按整数步进
summary: 16px 图标之间留 4px 空隙，按 20px 步进排布
domain: space
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.106 / 图标之间留 4px 呼吸位并按整数步进"
    relation: quote
    note: 精灵图里 16px 图标之间留 4px 空隙、按 20px 步进排布
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

16px 图标之间留 4px 空隙、按 20px 步进排布，图标位置落在整数上。

## 为什么

原书以 16px 图标加 4px 呼吸位、20px 间距为例，说明步进取整后每个图标的位置都能整除。作者的理由是算得整，切片和定位少出错，也不会漏出相邻图标。

## 体征

- 图标横坐标出现 13、27 这类值，背景定位差 1px，边缘露出邻图的一条边。
- 精灵图切片后每格宽度不一，图标在按钮里看起来偏左或偏右。
- 高密度工具栏里图标贴在一起，点错相邻图标的概率上升。

## 修复

图标尺寸 16px、图标间空隙 4px，槽位按 20px 的倍数定位（`calc(var(--i) * 20px)`）；描边、投影算进 16px 的可视区，不再外扩。图标放大到 24px 时，空隙与步进按同一比例重算并取整。（16/4/20 取自原书示例；放大后的数值为应用值，非原书）

## 正例反例

正例：`background-position: calc(var(--i) * -20px) 0`，槽位 20×20，图标居中占 16×16。
反例：`left: 17px`、`left: 34px` 随手写，切图时每格都差 1px。

## 证据与边界

> "if 16px icons with 4px breathing space between them are placed 20px apart" —— p.106

边界：针对位图精灵图或按固定槽位排布的图标带。矢量图标随字号弹性缩放时，间距跟着字号的相对单位走，不必锁死 20px 网格。
