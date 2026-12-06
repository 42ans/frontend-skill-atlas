---
id: TOOL-61
type: check
stance: constraint
severity: P2
title: 任意值里引用 CSS 变量改用圆括号：`bg-(--brand)`
summary: `bg-[--brand]` 在 v4 要写成 `bg-(--brand)`
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "tailwindcss@4.3.3"
snapshot: "2026-12-01"
evidence:
  - ref: tailwind-docs
    loc: "Tailwind 文档 / Variables in arbitrary values"
    relation: quote
    note: 这一节交代了为什么换括号，以及换成什么
    clause: "Variables in arbitrary values"
    url: "https://tailwindcss.com/docs/upgrade-guide#variables-in-arbitrary-values"
  - ref: tailwind-docs
    loc: "Tailwind 文档 / Variables in arbitrary values"
    relation: quote
    note: 给的是「旧简写换新简写」，不是删掉重写
    clause: "Variables in arbitrary values"
    url: "https://tailwindcss.com/docs/upgrade-guide#variables-in-arbitrary-values"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

任意值里用 CSS 变量的简写改成圆括号：`bg-(--brand)`、`text-(--fg)`；v3 的方括号写法 `bg-[--brand]` 在 v4 里不再是变量简写。

## 为什么

文档的解释是：v3 允许不写 `var()` 就把 CSS 变量当任意值用，但 CSS 后来的变化让这种写法经常有歧义，于是 v4 把语法改成圆括号，不再用方括号。失败依旧很安静——那些类名不再按变量简写解析，对应的颜色或尺寸不生效，构建不报错，只有页面上一片颜色丢失。从 v3 项目拷组件过来时最密集，因为这类类名长得和合法任意值 `bg-[#123456]` 只差一个符号。

## 体征

类名里成片出现 `bg-[--brand]`、`text-[--fg]`、`border-[--line]`、`p-[--space]`；升级后这些声明对应的颜色或间距全没了，同页其它 utility 正常；`grep` 出来的 `-[--` 在 v3 分支里是能用的老写法。

## 修复

把 `-[--变量名]` 改成 `-(--变量名)`，只动「方括号里以 `--` 开头、且整段就是变量名」的那类类名；`bg-[#123456]`、`bg-[url(./a.png)]`、`w-[calc(100%-2rem)]` 这类真任意值一律不动。升级工具会处理大部分，跑完按 `-[--` 复核一遍残余。

## 正例反例

正例：`<div class="bg-(--brand-color)">`。
反例：`<div class="bg-[--brand-color]">`。

## 证据与边界

> "In v3 you were able to use CSS variables as arbitrary values without `var()`, but recent updates to CSS mean that this can often be ambiguous, so we've changed the syntax for this in v4 to use parentheses instead of square brackets." —— Variables in arbitrary values

> "To update your project for this change, replace usage of the old variable shorthand syntax with the new variable shorthand syntax:" —— Variables in arbitrary values

边界：只认「方括号内以 `--` 开头的变量简写」。同一节还有另一处破坏性变化——`grid-cols-[max-content,auto]` 里的逗号在 v4 要写成下划线——那是另一条，别混在同一批替换里。v3 项目里方括号写法是对的，本条只对 v4。能不能靠扫描全自动修也要看边界：类名可能来自拼接或配置文件，正则只认字面量。
