---
id: FORM-04
type: rule
stance: constraint
title: 有界输入用有界控件
summary: 数值有上下限，就让控件本身拦住越界值
domain: component
scope: [web]
platform: any
severity: P1
detect: scanner
source_tier: book
conflicts: [FORM-14]
evidence:
  - ref: about-face-4
    loc: "p.640 / Ch.21 Design Details: Controls and Dialogs"
    relation: quote
    note: 输入有界就用有界控件，从源头挡住非法值
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
输入值有边界时，应当用有界控件（微调器、滑块、下拉）来承接，而不是给一个什么都能输入的文本框。

## 为什么
有界控件从源头限制可输入的值，用户无论怎么操作都进不了界外值；无界文本框允许任意字符，应用只能等输完再拒绝。原书说给一个能接受 ±100 万、实际只允许 7 到 35 的控件「对谁都没好处」。

## 体征
「数量」是 `<input type="text">`，能打出 `abc`、`-5`、`99999`；提交后前端才标红说超出范围。控件本身没有任何范围痕迹，用户要试错才知道界限。

## 修复
数值→`<input type="number" min max step>`；离散少量值→`<select>`；连续区间且拖动比输入自然→`<input type="range">`。把上下限同时写成字段旁的提示文字，让界限在输入前可见，而不只存在于校验函数里。

## 正例反例
正例：`<input type="number" min="1" max="35">`，越界值按不进去，旁边标着允许范围。
反例：`<input type="text">` 收下 999，提交时提示「数量超出范围」。

## 证据与边界
> "Use bounded controls for bounded input." —— p.640

边界：原书说的是「输入控件」这一层——判断依据是控件有没有把可接受范围清楚传达给用户，不是数据本身有没有范围（p.640）。合法值太多、无法用控件穷举的输入（信用卡号、自由文本备注）仍用无界输入加校验，与本条不矛盾；与 FORM-14 的冲突是严格程度问题，不是对错问题。
