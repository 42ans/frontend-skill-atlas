---
id: IDP-18
type: rule
stance: constraint
title: 错误提示放在提交按钮上方
summary: 错误框放在表单顶部，放大后根本不在视野里
domain: component
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.280 / A Registration Form"
    relation: quote
    note: 提交按钮处才是用户正在看和操作的位置
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
表单提交失败时的整体错误提示区应放在提交按钮上方，而不是表单开头。

## 为什么
原书说提交按钮是用户正在看、正在操作的地方，错误放在它上方最能引起注意；而且用户会放大页面，出现在表单顶部的错误可能根本不在当前视口内（p.280）。

## 体征
提交失败后错误框出现在表单最上方，用户还停在底部的提交按钮处，屏幕上没有任何变化，只会反复点提交；或者错误只写在第一个字段旁边，用户不知道是整个表单失败了。

## 修复
把错误容器放在 submit 按钮之前（书里的 `#error` 就在按钮上方，p.281）；有错时填入文字，无错时用 `#error:empty { display: none }` 让它不占位（p.281）。错误区同时要能被播报（加 live region 与 role="alert"，p.281）。

## 正例反例
正例：`<div id="error" role="alert" aria-live="assertive"></div><button type="submit">注册</button>`。
反例：错误框是 `<form>` 的第一个子元素，提交后用户在底部完全看不到。

## 证据与边界
> "Since the submit button is where the user is looking and working, this does the best job of bringing the error to their attention." —— p.280

边界：原书这里讲的是「整个表单出错」的总体提示（p.280）；逐字段的错误说明仍然要贴着对应字段，书里 p.285 的例子就放在字段下方。两者不是二选一。
