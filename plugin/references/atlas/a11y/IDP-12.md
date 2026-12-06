---
id: IDP-12
type: rule
stance: constraint
title: 字段说明要和标签一起被念
summary: 说明文字没关联到输入框，读屏不会念它
domain: a11y
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.285 / A Registration Form"
    relation: quote
    note: 说明的关联方式与标签相同，只是播报顺序靠后
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
与输入框相关的说明文字（格式要求、提示、错误原因）要以和标签相同的方式关联到该输入框，用 `aria-describedby` 指向说明元素的 id。

## 为什么
原书说说明「is connected much like the label」，区别只在播报顺序：说明在标签、当前值、输入类型和（无效）状态之后最后读出（p.285）。没有这层关联，说明对读屏用户等于不存在。

## 体征
提示写成 `<p>密码长度要求…</p>` 放在输入框下面，但这段没有 id，input 上也没有 `aria-describedby`；读屏聚焦密码框时只念「选择密码，安全输入」，提示完全听不到。视觉上提示就在输入框旁边，所以审稿时看着完全正常。

## 修复
给说明元素一个 id（例如 `password-hint`），在输入框上写 `aria-describedby="password-hint"`；错误原因走同一条路径，并在有错时加 `aria-invalid="true"`（p.285）。提示文字本身不要塞进 placeholder 顶替标签（见 `IDP-17`）。

## 正例反例
正例：`<input id="password" aria-describedby="password-hint" aria-invalid="true">` + `<p id="password-hint">密码长度不足</p>`。
反例：提示是输入框旁边的裸 `<p>`，没有任何 id 与关联属性。

## 证据与边界
> "the description is connected much like the label." —— p.285
> "The only difference is in terms of order: the description is read last." —— p.285

边界：原书是在错误提示的语境里写这条（p.285），普通输入提示同理。说明文字该多长、能不能包含多条（多个 id 空格分隔）原书没讨论；这条只管「有没有一条可被念出的关联」。
