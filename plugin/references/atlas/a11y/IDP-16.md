---
id: IDP-16
type: rule
stance: constraint
title: 输入控件要有绑定的标签
summary: 标签没绑上，读屏跳过它直接念「编辑框」
domain: a11y
scope: [web]
platform: web
severity: P0
detect: scanner
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.268 / A Registration Form"
    relation: quote
    note: label 的 for 用输入框的 id 值建立关联
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
每个输入控件都要有关联的 `<label>`：用 `for` 指向控件的 `id`，或把控件包在 `label` 里；`for` 与 `id` 的字符串要一致，id 应当唯一。

## 为什么
原书说标准做法是用 `<label>` 的 `for` 属性指向控件的 `id`，id 因此应当唯一，不唯一会违反 WCAG 4.1.1 的解析规则（p.268）。读屏用户在表单里是在字段之间直接跳的，标签会被跳过——没有和控件关联的标签等于不存在（p.269）。同一本书 p.285 的示例也把复选框包在 `<label>` 里，同样算关联。

## 体征
`<label>邮箱</label><input type="email">` 没有 for/id，也没有包裹；或 `for="email"` 而输入框是 `id="userEmail"`，两边对不上；读屏聚焦时只念「编辑框」，标签文字被跳过；用鼠标点标签文字，输入框也不会获得焦点。

## 修复
显式绑定：`<label for="email">邮箱</label><input id="email" type="email">`，for 与 id 的字符串完全一致，一个 id 只出现一次。包裹式：`<label>邮箱<input type="email" name="email"></label>`，让 label 直接包住控件，同样能建立关联。标签文字放在 label 里，不要只用 placeholder（见 `IDP-17`）。

## 正例反例
正例：`<label for="password">设置密码</label><input id="password" type="password">`，或 `<label>设置密码<input type="password" name="password"></label>`。
反例：`<label>密码</label><input type="password">`，两者毫无关联。

## 证据与边界
> "The standard way to achieve this is by using a <label> element, which takes a for attribute." —— p.268

边界：把输入框包在 label 里也能隐式关联，原书 p.285 的示例就是这么写复选框的；两种方式都能让读屏念出标签。id 唯一性在原书里同时是 WCAG 解析规则的要求（p.268），不只是为了标签关联。
