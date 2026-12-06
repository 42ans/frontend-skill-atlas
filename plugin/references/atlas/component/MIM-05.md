---
id: MIM-05
type: rule
stance: constraint
title: 表单要接受多种格式
summary: 卡号带不带空格都该收，别逼用户先规范自己
domain: component
scope: []
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: designing-with-the-mind-in-mind
    loc: "Ch.8 / We Seek and Use Visual Structure"
    relation: quote
    note: 接受多种格式后在内部归一化
review: unreviewed
modality_check: 原文用 should accept（应当接受），是规范语气；本库记为约束，指「不得只接受无分隔符的单一格式」，边界里已说明自由文本字段不受此限。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
电话、卡号、日期这类格式化输入要接受多种写法（含空格与分隔符），在提交时归一化解析；不要只接受连续无分隔的数字。

## 为什么
书把它写成表单的通用要求：应接受信用卡号、身份证号、电话号码等的多种不同格式，再解析成内部格式（Ch.8）。用户记的是自己习惯的写法，逼他改成机器格式，等于把解析成本转嫁给每一个人。

## 体征
卡号输 16 位连续数字才通过；电话带空格报错；日期只认一种分隔符；粘贴带分隔符的号码直接被判无效。

## 修复
输入时接受并容忍分隔符，提交前去掉非数字字符再校验；输入框按组显示（1234 5678 9012 3456）帮助复查。

## 正例反例
正例：`4111 1111 1111 1111` 与 `4111111111111111` 都通过。
反例：只接受 16 位无空格，用户要手删空格。

## 证据与边界
> "Forms presented in software and Web sites should accept credit card numbers, social security numbers, phone numbers, and so on in a variety of different formats and parse them into the internal format." —— Ch.8 / We Seek and Use Visual Structure

边界：这条针对**有固定内部格式**的字段；自由文本与搜索框不需要格式兼容。归一化不等于放松校验——格式仍要判对错。
