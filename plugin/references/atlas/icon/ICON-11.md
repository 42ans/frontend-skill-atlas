---
id: ICON-11
type: rule
stance: suggestion
title: 校验图标与字段同行
summary: 校验图标要和出错的字段排在同一行
domain: icon
scope: [web]
platform: web
detect: render
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.26 / Ch.2 Providing feedback"
    relation: quote
    note: 校验图标与字段同行以免歧义
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
表单的校验图标要排在与对应字段同一行，否则用户分不清它属于哪个字段。

## 为什么
原书说这样可以避免歧义；把图标放进字段内部也成立，前提是字段留了足够的内边距（p.26）。

## 体征
错误图标漂在两个字段之间，或只在页面顶部出一个叉；用户不知道该改哪一格。

## 修复
把图标移到该字段的同一行——字段内右侧，或标签与输入框之间；放进字段时加大右侧内边距，别让图标压住输入内容。

## 正例反例
正例：邮箱字段右侧一个叉，与输入框在同一条水平线上。
反例：三个字段共用一行错误图标，看不出是哪一个错了。

## 证据与边界
> "position them on the same line as the relevant field to avoid ambiguity" —— p.26

边界：原书用的是 it's best（最好），并给出「放进字段内」的替代方案；多字段共用一条汇总错误时，图标属于汇总条而非某个字段，不适用这条。
