---
id: WFD-14
type: rule
stance: constraint
title: 红色只留给错误
summary: 提示文字要靠红色才被看见，说明设计已经复杂了
domain: copy
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: web-form-design
    loc: "p.266 / Ch.10 Unnecessary Inputs"
    relation: quote
    note: 除错误之外不要用红字
review: unreviewed
modality_check: 原文用 should be avoided（应当避免），不是 must；本库记为约束，指「红色不得用于非错误内容」，边界里已给品牌色为红时的例外处理方式。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
红色文字只用于错误信息。不要用它强调提示、帮助或任何非错误内容。

## 为什么
书的判断带一点讽刺：靠红色去吸引对帮助文字的注意，本身就说明这个问题被设计复杂了——除错误之外的红色都该避免（p.266）。红色是稀缺的警示信号，滥用之后真正的错误就不再突出。

## 体征
字段说明用红字；必填星号、价格、限时提示都是红色；整页红色元素多于错误提示。

## 修复
提示与说明用常规文字色或中性色块，强调靠位置、图标与对比度；红色只出现在错误态，并与图标、文案配合（`FORM-17`：错误不能只靠红色）。

## 正例反例
正例：字段说明用灰字，错误行用红字 + 图标 + 文案。
反例：帮助文字用红字，结果真出错时两者混在一起。

## 证据与边界
> "Trying to draw attention to help text in this way is not advised, as red text for anything but errors should be avoided." —— p.266

边界：品牌色本身是红色时无法回避用红，但**警示语义**仍要与其他红色用法区分开（例如靠图标与位置），不能共用同一套视觉信号。
