---
id: USWDS-06
type: rule
stance: constraint
title: 别替用户改姓名的大小写
summary: McNamara、van der Waals 的大小写是名字的一部分
domain: component
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: uswds
    loc: "Create a user profile > Name > What not to do"
    relation: quote
    note: 有些姓名的大小写本身就是名字的一部分
    clause: "Create a user profile > Name > What not to do > Do not normalize casing in names"
    url: "https://designsystem.digital.gov/patterns/create-a-user-profile/name/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
收姓名时不要自动转成标题式或全大写，大小写按用户输入的保留。

## 为什么
USWDS 举了 McNamara 和 van der Waals：这类姓名的大小写是名字本身的一部分，规范化等于把名字写错。用户看到自己的名字被系统改写，也会怀疑这个系统是否可靠。

## 体征
输入 `mcnamara`，离开字段后变成 `Mcnamara`；导出的名单里所有姓氏都是全大写；中文、荷兰语姓名里的词间小写被吃掉。

## 修复
去掉姓名输入框上的 `text-transform: capitalize/uppercase`；后端不做 `.title()`、不做首字母大写，只 `trim()` 首尾空格；展示时也用原样值，不要另存一份「格式化后的姓名」。

## 正例反例
正例：姓名框输入什么就存什么，列表、邮件、证件上都用同一个字符串。
反例：注册时后端调 `name.title()`，`van der Waals` 变成 `Van Der Waals`。

## 证据与边界
> "Do not normalize casing in names. In some names, such as McNamara and van der Waals, casing is part of the name." —— USWDS / Name

边界：这条只管大小写，不管别的清洗——去首尾空格、合并连续空格仍然合理。USWDS 没说不能限制长度，它反而建议给每个字段留足空间（见同页 What to do）。
