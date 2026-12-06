---
id: IDP-15
type: rule
stance: constraint
title: 会跳转的链接别标成按钮
summary: 链接加 role=button，读屏说按钮却整页跳走
domain: a11y
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.208 / A List of Products"
    relation: quote
    note: 覆盖链接角色会让读屏念按钮，但行为仍是跳转
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
行为是跳转的链接不应加 `role="button"`。

## 为什么
原书说这会把链接的隐式角色 link 覆盖成 button，读屏于是把它念成按钮，可点击后仍然加载新页面；对盲人读屏用户来说这是欺骗性的、令人困惑的，应当避免（p.208）。真正执行动作的控件才该长成按钮的样子（p.209）。

## 体征
`<a href="/product/x" class="button" role="button">立即购买</a>`：读屏念「立即购买，按钮」，用户按回车以为执行了一个动作，结果整页跳走；在链接列表里它也不按链接的格式被列出。

## 修复
去掉 `role="button"`，保留 `<a href>` 的隐式链接角色。**不要把它画成按钮**——原书在 p.209 建议给链接单独做一种 call-to-action 样式：比普通链接醒目，但**不像按钮**。真正执行动作的控件（打开弹窗、提交表单、切换状态）才用 `<button>`。

## 正例反例
正例：`<a href="/product/x" class="call-to-action">立即购买</a>`——醒目，但仍是链接的样子。
反例：`<a href="/product/x" class="button" role="button">立即购买</a>`——外观是按钮、行为是跳转，还骗了读屏。

## 证据与边界
> "the link will be announced as a button in screen reader software" —— p.208
> "which has more visual purchase than a standard link but which does not resemble a button" —— p.209

边界：原书针对的是「外观像按钮、行为是链接」的购买控件（p.208–209）。它没有说 `role="button"` 本身不能用——用在真正执行动作的自定义控件上是另一回事。
