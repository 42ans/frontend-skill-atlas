---
id: FORM-17
type: rule
stance: constraint
title: 错误不能只靠红色
summary: 红色可以用，但得有文字和图形兜底
domain: a11y
scope: [web]
platform: any
severity: P1
detect: render
source_tier: book
evidence:
  - ref: designing-interfaces
    loc: "p.417 / Ch.8 Getting Input from Users"
    relation: quote
    note: 红色可放心用，但色盲用户需要其他线索
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
用红色标错误是可以的，但不能只用颜色：还要有文字、加粗、图形等其他线索，因为很多人辨色困难。

## 为什么
原书说红色在表单错误语境里是通用联想，可以放心用；但红绿色盲的人看不出这个差别，所以必须叠加语言、非夸张的粗体、图形。

## 体征
出错的字段只是边框变红，别的什么都没变；错误汇总是一行红字，没有图标、没有「错误」二字、没有加粗。

## 修复
字段旁加图标（`aria-hidden`）加文字「错误：…」；label 或提示文字加粗；顶部汇总用 `role="alert"` 并写明有几处错误。颜色只做辅助，去掉颜色后信息仍然完整。

## 正例反例
正例：红边框加警示图标加「邮箱格式不对」，三样同时在。
反例：只有红边框，没有文字也没有图标。

## 证据与边界
> "Use it freely, but since so many people are colorblind with respect to red, use other cues, too" —— p.417

边界：原书没说红色不能用，反而说可以放心用（use it freely）；本条反对的是「只有红色」。加粗也不要夸张——原书写的是 bold text, not huge。
