---
id: WEB-01
type: rule
stance: constraint
title: 深色主题要在 html 上声明 color-scheme
summary: 不声明，滚动条与原生控件仍按浅色画，在深色底上就是低对比的亮条
domain: color
scope: [web]
platform: web
severity: P2
detect: scanner
source_tier: wheel
evidence:
  - ref: web-interface-guidelines
    loc: "README.md / Set the appropriate color-scheme"
    relation: quote
    clause: "color-scheme: dark on <html>"
    url: "https://github.com/vercel-labs/web-interface-guidelines"
    note: 不声明时滚动条与设备 UI 不会跟着深色走，对比度错位
  - ref: web-interface-guidelines
    loc: "README.md / Windows <select> background"
    relation: quote
    clause: "Explicitly set background-color and color on native select"
    url: "https://github.com/vercel-labs/web-interface-guidelines"
    note: 第二证据（同族）：深色下原生 select 对比度仍会坏，Windows 上尤甚
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

站点提供深色主题时，要在 `<html>` 上声明 `color-scheme: dark`。

## 为什么

滚动条、原生下拉不是你画的，是浏览器按它以为的配色方案画的。不声明就按浅色画：深色页上一条亮滚动条、一批浅底控件，刺眼又压低对比。

## 体征

深色页滚动条是浅灰或白色；`<select>` 弹层白底；日期输入弹出浅色选择器。浅色下看不见，一换深色全冒出来。

## 修复

`html { color-scheme: dark; }`；跟随系统用 `light dark`（CSS 标准行为，非原文，属推断）。声明后自带部件改用对应配色：滚动条、表单控件、聚焦环都跟着变。

## 正例反例

正例：`<html>` 带 `color-scheme: dark`，滚动条深灰，原生下拉深底浅字。
反例：只改了 `body { background: #111 }`，滚动条仍白，`<select>` 弹层一片白。

## 证据与边界

> "Style the `<html>` tag with `color-scheme: dark` in dark themes so that scrollbars and other device UI have proper contrast." —— README.md / Set the appropriate color-scheme
> "Explicitly set `background-color` & `color` on native `<select>` to avoid dark-mode contrast bugs on Windows." —— README.md / Windows `<select>` background

边界：原文只给了「深色主题声明 `color-scheme: dark`」这一个做法；`light dark` 跟随系统、切换时同步更新，是 CSS Color Adjust 的标准行为与我们的推断。本条只管浏览器自带部件的配色，不管页面自己的配色。第二句是同族条目的另一头：不提 `color-scheme`，而是给原生 `<select>` 显式设色兜底 Windows 的深色 bug——声明让浏览器自己画对，设色是它没画对时的补丁。
