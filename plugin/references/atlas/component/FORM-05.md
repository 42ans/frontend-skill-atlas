---
id: FORM-05
type: rule
stance: constraint
title: 界限要事先看得见
summary: 输完才拒绝的文本框不是有界控件，是粗鲁控件
domain: component
scope: [web]
platform: any
severity: P1
detect: render
source_tier: book
conflicts: [FORM-14]
evidence:
  - ref: about-face-4
    loc: "p.640 / Ch.21 Design Details: Controls and Dialogs"
    relation: quote
    note: 事后拒绝输入不是有界控件；有界要事先传达边界
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
有界控件必须让用户在输入之前就看得到可接受范围；输完才拒绝取值的文本框不算有界控件。

## 为什么
原书把「有界」定义在控件能否清楚传达边界上，而不是数据有没有边界：输入后才拒绝，用户是在撞墙之后才知道墙在哪，所以原书称这种控件为「粗鲁的控件」。

## 体征
日期框允许你打完 `2024-13-45`，离开字段时才在下方冒出一行红字；输入框旁边没有任何范围或格式提示，唯一的反馈是提交后的错误。

## 修复
在控件本身或紧邻位置给出范围和格式：`min`/`max`/`step` 属性、`pattern`、下拉的可选项、字段下方一行提示文字。拒绝时把原因写在字段旁，而不是只把边框标红。

## 正例反例
正例：滑块两端标着上下限，拖不出界，旁边的文字说明可填范围。
反例：文本框先收下超范围的值，失焦后才弹「超出范围」。

## 证据与边界
> "A text field that rejects the user’s input after he enters it is not a bounded control. It is a rude control." —— p.640

边界：原书要求「preferably visually」，最好视觉可见，读屏等非视觉通道也算事先传达。有些值域只能在整段输入完成后判定（地址、卡号校验位），这类仍要事后校验——见 FORM-12 的停顿/失焦时机；本条反对的是「本可事先说明却不说明」。
