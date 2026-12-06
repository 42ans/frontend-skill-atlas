---
id: DSY-10
type: rule
stance: suggestion
title: 模块之间也要定关系
summary: 只定义模块不够，还要定它们的相对重要性与次序
domain: system
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: design-systems
    loc: "p.156"
    relation: quote
    note: 关系规则：视觉响度、旅程角色、构图层级
review: unreviewed
modality_check: 原文是 we should focus not only on the modules（应当同时），语气是建议；本库只在断言里要求「必须定义关系」，边界已写明它是模块化后期的问题，不构成起步阶段的硬禁令。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
模块化系统不能只定义模块本身，还必须定义模块之间的关系：相对重要性（视觉响度）、在用户旅程中的角色、在整体构图里的层级。

## 为什么
书的判断是：只盯模块，拼起来仍然不整体——要么把注意力平均分配，要么谁也不知道谁该更响。所以要同时定义关系规则：彼此如何相关、相对重要性（例如视觉响度）、在整体旅程中的角色、在整体构图中的层级（p.156）。

## 体征
每个组件单看都对，拼起来没有主次；一屏里三块卡片强度相同，用户不知道该先看哪个；跨团队页面里，同一种「次要」元素在不同页面轻重完全相反。

## 修复
在模式条目里补一节「关系」：与谁同级、谁更响、在流程里排第几、和谁不能同屏出现。

## 正例反例
正例：条目写明「主按钮比次按钮更响；警告条永远压过同屏其它消息」。
反例：库里有 20 个组件各自完备，却没有一句话说明它们怎么组合。

## 证据与边界
> "we should focus not only on the modules, but also on the connections between them: the rules of how they relate to one another, their relative importance (such as visual loudness), their role in the overall user journey, their hierarchy in the overall composition." —— p.156

边界：这是模块化后期的问题——书自己也说，模块化前期先有模块才有关系。起步阶段就要求关系规则，会把系统卡在设计阶段。
