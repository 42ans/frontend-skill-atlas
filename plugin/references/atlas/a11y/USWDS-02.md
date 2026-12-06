---
id: USWDS-02
type: rule
stance: constraint
title: 表单顺序由 DOM 决定
summary: 用 CSS 调换位置，读屏仍按 HTML 顺序念
domain: a11y
scope: [web]
platform: web
severity: P0
detect: scanner
source_tier: guideline
evidence:
  - ref: uswds
    loc: "Form > Accessibility guidance"
    relation: quote
    note: 屏幕阅读器按 HTML 顺序朗读表单元素
    clause: "Form > Accessibility guidance > Don't control element order with CSS"
    url: "https://designsystem.digital.gov/components/form/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
表单控件在 HTML 里的顺序要与屏幕上一致；不要用 CSS 把它们挪到别的位置。

## 为什么
USWDS 说屏幕阅读器按表单元素在 HTML 里的先后朗读：视觉顺序和源码顺序一旦分叉，读屏用户听到的顺序就与身边人看到的不一样，两边讨论的是两个不同的表单。

## 体征
两栏表单里，视觉上先右栏后左栏，HTML 里却右栏在前；或提交按钮用 `order` 挪到视觉右下角，而 DOM 里排在中间；移动端用 `flex-direction: row-reverse` 把地址两行倒过来。

## 修复
按视觉顺序重写 HTML；布局只用 `display: flex/grid` 的对齐与间距，不用 `order`、`row-reverse`、`grid-area` 交换顺序，也不用绝对定位把控件挪位；必须做多栏时，保证源码顺序等于阅读顺序。

## 正例反例
正例：单列自上而下，DOM 顺序与视觉顺序一致，窄屏也不需要重排。
反例：桌面两栏「左姓名、右地址」，DOM 里先写地址再用 `order` 把姓名排到左边。

## 证据与边界
> "Don't control element order with CSS. Display form controls in the same order in the HTML as they appear on screen." —— USWDS / Form

边界：这条针对表单控件；纯装饰元素（背景图形、分隔线）的顺序无关紧要。整块内容的响应式重排如果仍保持源码顺序，不在本条范围内。
