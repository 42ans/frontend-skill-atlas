---
id: FLUENT-12
type: principle
stance: suggestion
title: 菜单做动作，选择器收输入
summary: 要收集值就用 select，不要用菜单
domain: component
scope: [web]
platform: fluent
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Menu / Menu Preview"
    relation: paraphrase
    note: 菜单是动作入口，收集信息改用选择器
    clause: "Menu / Menu Preview"
    url: "https://fluent2.microsoft.design/components/web/react/core/menu/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
菜单项通常触发立即动作或把人带到新位置；需要收集输入（选一个值、多选）时，改用 select、dropdown 或 combobox。

## 为什么
原文把 menu 定义为动作/导航入口，并在同段明确让人改用 select、dropdown、combobox 来收集信息。

## 体征
用菜单做「选择国家」，点完只关闭菜单，值不回填，也不能打字筛选；或菜单项带复选框却不进表单。

## 修复
收集单个值用 select 或 dropdown；需要输入筛选用 combobox；菜单只留动作项。

## 正例反例
正例：「导出」菜单里放 PDF、CSV 等动作。反例：用「选择语言」菜单代替下拉选择，选完没有选中态。

## 证据与边界
> "Usually, the options in a menu initiate an immediate action or navigate someone to a new context." —— Menu / Menu Preview

边界：原文用 usually，不是禁止菜单承载设置；checkbox/radio menu 可用于多选或单选设置，但仍不能替代表单取值控件。
