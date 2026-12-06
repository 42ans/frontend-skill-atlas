---
id: APG-23
type: rule
stance: constraint
title: 同角色元素不能同名
summary: 列表里十个「编辑」，读屏分不清点的是第几行
domain: a11y
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Composing Effective and User-friendly Accessible Names"
    relation: quote
    note: 同角色元素要唯一命名，除非它们确实是同一个
    clause: "APG — Composing Effective and User-friendly Accessible Names"
    url: "https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

同一角色的多个元素，名字要各不相同；只有它们确实是同一个东西时，才可以共用一个名字。

## 为什么

引文把条件与例外都写明了：同角色、又不是同一个东西，就必须唯一。读屏用户拿名字当索引——眼睛能靠「这一行在张三旁边」认出编辑按钮属于谁，读屏只剩一串名字（机制推断：无障碍树里没有行的视觉位置，名字是唯一的分辨手段）。十个「编辑」排在一起，用户点进去之前不知道会改到谁。

## 体征

- 联系人列表每行都是 `<button>编辑</button>`，无障碍树里是十条同名按钮。
- 用读屏的按钮列表按名字跳转，十次都落在第一行的「编辑」上。
- 表格每行的删除按钮都叫「删除」，读屏念完「删除 按钮」下一句还是「删除 按钮」。

## 修复

把该行的对象名写进名字：`aria-label="编辑 张三"`，可见文字仍可以只写「编辑」。

## 正例反例

正例：每行 `<button aria-label={"编辑 " + contact.name}>编辑</button>`。
反例：一个列表里十个 `<button aria-label="编辑">`，谁是谁全看运气。

## 证据与边界

> "Create unique names for elements with the same role unless the elements are actually identical." —— APG — Composing Effective and User-friendly Accessible Names

边界：引文只覆盖「同角色」；不同角色的元素同名不在这句里。例外「确实相同」也没给判据——什么样才算同一个东西，得自己判断。与 WCAG-12 相邻而方向相反：那条要求同一功能在各页用同一个名字（一致），本条要求同一页里同类元素各有其名（可区分）；两者冲突时，先保证这一页内能区分。改可见文字也能唯一化，引文没规定只能改 `aria-label`。
