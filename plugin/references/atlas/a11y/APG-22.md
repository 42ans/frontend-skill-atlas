---
id: APG-22
type: rule
stance: constraint
title: 名字里不写角色名
summary: 读屏把角色念两遍——「导航 导航」「按钮 按钮」
domain: a11y
scope: [web]
platform: web
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Composing Effective and User-friendly Accessible Names"
    relation: quote
    note: 名称里不许出现角色名，读屏会连读成重复
    clause: "APG — Composing Effective and User-friendly Accessible Names"
    url: "https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

名称里不要出现角色名（button、navigation、image 这类词）。

## 为什么

读屏播报时自己会补上角色，模板是「名称，角色」（机制推断，引文只给了禁令没给原因）。名字里再写一遍角色名，听到的就是「导航 导航」「按钮 按钮」——多出来的那个词不提供任何信息，还把有用的词往后挤。

## 体征

- `<nav aria-label="导航">` 播报成「导航 导航 地标」。
- `<button aria-label="按钮 关闭">` 播报成「按钮 关闭 按钮」。
- 页面上「搜索」按钮被命名成「搜索按钮」，念出来是「搜索按钮 按钮」。

## 修复

把角色词从名字里删掉，只留功能或对象：`<nav aria-label="产品">`、`<button aria-label="关闭">`。

## 正例反例

正例：`<nav aria-label="产品">`，念「产品 导航」。
反例：`<nav aria-label="产品导航">`，念「产品导航 导航」。

## 证据与边界

> "Do NOT include a WAI-ARIA role name in the accessible name." —— APG — Composing Effective and User-friendly Accessible Names

边界：引文禁的是角色名这一类词，没说名称该多长、该不该带对象（带对象是为了区分同名，见 APG-23）。地标页有同一条禁令（不许把 landmark 角色写进 label），那是本条在地标上的落地，未另立条目。它也没说「关闭」这种只含功能词的名字够不够——够不够取决于元素本身说不说得清，不在这一句里。
