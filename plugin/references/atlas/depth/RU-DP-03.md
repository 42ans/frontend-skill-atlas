---
id: RU-DP-03
type: pattern
stance: suggestion
title: 阴影越大 = 抬得越高
summary: 小阴影配紧模糊只是略抬起；层级固定成一套，五个通常够
domain: depth
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.180 / Use shadows to convey elevation"
    relation: quote
    note: 阴影大小与模糊表达 z 轴高度
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

阴影的大小与模糊半径决定元素在 z 轴上离用户多近：小而紧的阴影只是略微抬起，大而散的阴影则显得贴近用户、也更抢注意力。

## 为什么

原书：越靠近用户的东西越吸引注意，所以按钮用最小的阴影、下拉用中等、模态用最大的；把阴影预先定成一套固定值还能省掉每次挑选的时间。

## 体征

模态对话框与普通标签卡用同一条 `0 2px 4px`；或者一屏里出现七八种互不成比例的阴影，层级读不出来。

## 修复

按角色定 3–5 级阴影（按钮、卡片、下拉、模态、拖拽中），级别之间只按偏移与模糊线性加码；交互时升一级，按下时降级或去掉。（级数与应用值是我们的建议，非原书）

## 正例反例

- 正例：按钮 `0 1px 2px`、卡片 `0 1px 3px`、下拉 `0 8px 24px`、模态 `0 24px 48px`。
- 反例：全站只有一条 `0 2px 4px`，模态和标签卡一样「贴」在页面上，遮罩之外毫无压迫感。

## 证据与边界

> "Small shadows with a tight blur radius make an element feel only slightly raised off of the background" —— p.180
> "five options is usually plenty" —— p.182

限定：五级是 usually，不是规定；原书要求先定最小与最大两级、中间按大小线性补齐（p.183），而不是东挑一条西挑一条。
