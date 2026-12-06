---
id: MIM-01
type: rule
stance: constraint
title: 同功能控件要放在同一位置
summary: 位置一变，用户就按旧预期去看，然后看不见
domain: layout
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: designing-with-the-mind-in-mind
    loc: "Ch.6 / Our Perception is Biased"
    relation: quote
    note: 同功能的信息与控件在各页应放同一位置
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
同一功能的信息与控件，在它出现的每一页都要放在**同一个位置**，并保持一致的视觉形态。

## 为什么
书的策略直接来自知觉的偏置：同一功能的信息与控件在不同页面上应放在相同位置（Ch.6）。人是按「我上次在哪儿找到它」生成预期的，位置一变，注意力就落回旧位置——不是没渲染，是没被看见。

## 体征
「保存」在编辑页在右上、在详情页在底部；分步流程里「上一步」每步换个角落；同一类提示时而顶部时而右下。

## 修复
把跨页复用的元素（导航、主/次操作、状态提示、搜索）列成位置表，固定槽位；新增页面从槽位里取，不自行安排。

## 正例反例
正例：三个步骤页的「下一步」都在右下同一位置，尺寸与样式一致。
反例：每页的保存按钮位置都随内容长度变化。

## 证据与边界
> "Place information and controls in consistent locations. Controls and data displays that serve the same function on different pages should be placed in the same position on each page on which they appear." —— Ch.6 / Our Perception is Biased

边界：一致性针对**同一功能**，不是要求所有页面套同一模板；一次性流程页、内容主导的阅读页不受此约束。
