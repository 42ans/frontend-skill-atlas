---
id: FORM-02
type: principle
stance: suggestion
title: 让错误不可能发生
summary: 消除错误提示，靠的是不让错误发生
domain: component
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: about-face-4
    loc: "p.674 / Ch.21 Design Details: Controls and Dialogs"
    relation: quote
    note: 不让用户进入错误状态，是消除错误消息最好的办法
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
消除错误消息最好的办法是让用户根本不可能进入错误状态，而不是等出错之后再弹一条提示。

## 为什么
原书认为错误消息并不能阻止用户犯错，它保护的是应用而不是用户；要消除消息，先减少用户犯错的可能：用有界控件、把可选值列出来、能查到的值不要让用户填。

## 体征
数量字段接受任意文本，提交后才弹「请输入 1 到 100 的整数」；邮编要用户手打，而地址里已经能推出邮编；日期要用户自己敲，而系统时钟就有今天。

## 修复
把该字段换成本来就限制取值的形态：`<input type="number" min max step>` 或 `<select>`；邮编从已填地址推导后只读显示；日期取系统时间或从上下文带出。目标不是把错误文案写得更清楚，是让这条文案没有机会出现。

## 正例反例
正例：数量用带上下限的 number 输入，越界值根本按不进去。
反例：数量是自由文本框，提交后弹「数量必须是 1 到 100」。

## 证据与边界
> "Making it impossible for users to make errors is the best way to eliminate error messages." —— p.674

边界：原书说这是「最好的」办法，不是唯一办法——信用卡号这类合法取值太多、无法用有界控件穷举的输入，仍需要校验与错误提示（原书在 p.646 承认 validated entry 在这种情况下仍必要）。这条不推翻实时校验与错误呈现那几条。
