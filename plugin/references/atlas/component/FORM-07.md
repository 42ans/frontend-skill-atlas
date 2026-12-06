---
id: FORM-07
type: rule
stance: constraint
title: 占位提示不能当标签
summary: 提示一输入就没了，标签得留下
domain: component
scope: [web]
platform: any
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: designing-interfaces
    loc: "p.397 / Ch.8 Getting Input from Users"
    relation: quote
    note: 提示会被输入覆盖，所以不要因此删掉标签
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
用占位提示（placeholder / Input Prompt）说明字段时，仍要保留常驻的字段标签，因为提示在用户输入后就被覆盖了。

## 为什么
原书说提示文字盖在输入位置上，用户一打字就消失；再次回到这张表单时，用户可能已不记得这一栏问的是什么，标签是唯一还在的线索。

## 体征
输入框里灰字「请输入邮箱」，旁边没有 `<label>`；输入后灰字消失，屏幕上只剩一个空白框，再回来看不出这栏要填什么。读屏也可能只听到一个没有名字的编辑框。

## 修复
每个输入配一个 `<label for="…">`（或 `aria-labelledby`），placeholder 只放格式示例（如 `name@example.com`）；「必填/可选」写进 label 或紧邻文字，不要只靠 placeholder 的颜色。

## 正例反例
正例：`<label for="email">邮箱</label><input id="email" placeholder="name@example.com">`。
反例：`<input placeholder="请输入邮箱">`，没有 label。

## 证据与边界
> "don’t remove the labels—that prompt is gone once the user types over it" —— p.397

边界：原书留了一个很窄的口子：如果提示在用户清空后会自动放回，且问的是姓名、邮箱这类用户极熟悉的信息，才可以完全不用标签（p.397）。这要求实现绝对可靠，否则回到表单时字段就无标识；无障碍实践也不接受 placeholder 充当 label。
