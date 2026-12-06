---
id: FORM-08
type: rule
stance: constraint
title: 必填项要标出来
summary: 哪些必填，用户得在填之前知道
domain: component
scope: [web]
platform: any
severity: P1
detect: scanner
source_tier: book
conflicts: [FORM-10]
evidence:
  - ref: designing-interfaces
    loc: "p.41 / Ch.1 What Users Do"
    relation: quote
    note: 必填字段要清楚标出，且数量要少
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
表单里必须填的字段要清楚标出来，让用户在开始填之前就知道哪些可以跳过。

## 为什么
原书把「清楚标出必填项」列为减少前期提问的直接做法：用户要知道哪些能跳过，才可能真的跳过；不标出来，用户要么全填，要么提交后才知道缺了什么。

## 体征
十个字段全无标记，提交后才知道第 3、7 栏必填；或者用了红色星号但页面没有图例，用户不知道星号是必填还是注释。

## 修复
必填字段的 label 里加可见标记（`<span aria-hidden="true">*</span>`），同时给控件加 `required` 或 `aria-required="true"`；表单顶部放一句「标 * 的为必填」。如果所有字段都必填，就在顶部说明「本页全部必填」，不要每栏都加星。

## 正例反例
正例：label「邮箱 *」，顶部一行「* 为必填」。
反例：全部字段无标记，提交后逐个报「此项必填」。

## 证据与边界
> "clearly mark the required fields, and don’t make too many of them required" —— p.41

边界：标记方式（星号、文字、颜色）原书没规定，只要求「clearly」；不要只用颜色标，见 FORM-17。与 FORM-10 有张力：AF4 允许缺必填时不停下流程，DI 要求先把必填标清楚——两者可以并存，标出来不等于提交时拦截。
