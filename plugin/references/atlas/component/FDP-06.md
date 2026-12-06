---
id: FDP-06
type: rule
stance: constraint
title: 别用禁用提交按钮代替报错
summary: 按钮变灰等于把控制权和解释一起拿走
domain: component
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.65 / Form Design Patterns"
    relation: quote
    note: 能在用户预期时给反馈，就没理由禁用按钮
review: unreviewed
status: draft
conflicts:
  - designing-interfaces（p.398）：那条说占位提示还留在控件里时就应当禁用完成按钮；本节说既然能给出明确反馈，就没有理由禁用提交按钮来夺走用户控制权。情境重叠（提交按钮何时可点），结论相反，不裁决。
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要用「提交按钮置灰」来阻止用户提交。既然能在用户预期的那一刻给出明确错误反馈，就没有理由禁用按钮、把控制权从他手里拿走。

## 为什么
书的逻辑是条件式的：只要我们在用户预期的时候给出了清晰的反馈，就没有正当理由靠禁用按钮来夺取控制权（p.65）。禁用同时拿走了两件事——能不能点，以及为什么不能点；用户面对的是一块沉默的灰。

## 体征
整段表单填完后按钮仍是灰的，找不到是哪个字段不合格；键盘用户 Tab 跳过按钮，读屏也读不到原因。

## 修复
按钮保持可点，提交时统一校验并给出错误清单与字段级提示；确实要走「先禁用」的路径时，必须同时给出实时、可见、可读的**原因**。

## 正例反例
正例：必填未填时按钮仍可点，点了就地标出缺哪几项。
反例：按钮灰着，旁边没有任何说明。

## 证据与边界
> "As we’re providing users with clear feedback, when the user expects it, there’s no good reason to take control away from the user by disabling the button anyway." —— p.65

边界：这条与 `FORM-13`（来自 Designing Interfaces）冲突：那条要求在占位提示未被替换时禁用完成按钮。本库不收裁决——若采用禁用，至少要让原因在按钮**旁边**可见，并保证读屏能读到（见 `M3-07`：禁用的控件仍应可聚焦）。
