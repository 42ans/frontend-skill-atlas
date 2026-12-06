---
id: FORM-06
type: rule
stance: constraint
title: 有限取值不要文本框
summary: 能列出来的值，就让用户选
domain: component
scope: [web]
platform: any
severity: P1
detect: judgment
source_tier: book
conflicts: [FORM-14]
evidence:
  - ref: about-face-4
    loc: "p.646 / Ch.21 Design Details: Controls and Dialogs"
    relation: quote
    note: 取值有限就不该用文本编辑控件
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
可接受的值是有限的一串时，不应当用文本编辑控件，应当让用户从列表或有界控件里选。

## 为什么
原书说文本框在这类场合是在做有界控件的活：数值改成有界数值控件（如滑块），文本串改成列表控件，用户就不必打字，也不会被逼着记住合法写法。

## 体征
「部门」「国家」「套餐」是空白文本框，用户得自己敲；敲错拼写后校验报「无效值」，而合法取值其实只有十几项。

## 修复
少量固定值→`<select>`（选项超过一屏时用可搜索的 combobox）；是/否→单选或开关；数值且连续→number/range。只有列表长到不实用时才退回文本框，并用 `pattern`、`maxlength` 兜住格式。

## 正例反例
正例：「国家」是下拉，选项就是全部合法值。
反例：「国家」是文本框，填「中国」「China」「CN」都可能被拒。

## 证据与边界
> "if the desired values are finite, the text edit control should not be used" —— p.646

边界：原书紧接着给了例外：值有限但多到列表不实用时（例如任意 30 个字母的字符串），文本框不可避免，此时用输入限制来兜（p.646）。所以判断在「列表是否实用」，不是「值是否有限」。姓名、生日、地址这类用户能准确输入的个人信息用文本框更省事，不必下拉。
