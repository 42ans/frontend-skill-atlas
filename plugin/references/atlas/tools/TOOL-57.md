---
id: TOOL-57
type: check
stance: constraint
severity: P1
title: v4 只写 `@import "tailwindcss"`，三条 `@tailwind` 指令已移除
summary: 留着 `@tailwind base` 三条，在 v4 里等于没引入
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "tailwindcss@4.3.3"
snapshot: "2026-12-01"
evidence:
  - ref: tailwind-docs
    loc: "Tailwind 文档 / Removed @tailwind directives"
    relation: quote
    note: 升级指南把 v3 的三条指令与 v4 的一条 @import 逐行对照
    clause: "Removed @tailwind directives"
    url: "https://tailwindcss.com/docs/upgrade-guide#removed-tailwind-directives"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

v4 的 CSS 入口只写一条 `@import "tailwindcss";`；v3 的 `@tailwind base;`、`@tailwind components;`、`@tailwind utilities;` 三条是已移除的指令，v4 不再按它们引入 Tailwind。

## 为什么

升级指南把这一节直接命名成「Removed @tailwind directives」，原文说 v4 用标准 CSS 的 `@import` 语句引入 Tailwind，而不是 v3 那三条 `@tailwind` 指令。危险在于失败方式很安静：这三条不是报错，而是不再被当作引入语句，构建照常结束，preflight 与 utility 却没进来。照 v3 教程或旧项目拷入口 CSS 的升级项目最容易踩。

## 体征

项目已经装到 v4，入口 CSS 仍是 `@tailwind base;` / `@tailwind components;` / `@tailwind utilities;` 三连；页面看上去完全没样式，但终端没有任何报错；或者为了「保险」把 `@import "tailwindcss";` 追加在三条之后，两套引入叠在一起。

## 修复

把三条整段删掉，换成一条 `@import "tailwindcss";`，放在入口 CSS 顶部；自己的其它 `@import` 放在它后面（v4 会自己打包这些导入，见 `Tailwind 文档 / Build-time imports`）。升级工具 `npx @tailwindcss/upgrade` 会顺带改这一处，但跑完要看 diff。

## 正例反例

正例：`app.css` 第一行 `@import "tailwindcss";`，其后才是 `@theme` 与自定义 `@layer`。
反例：三行 `@tailwind …;` 原样留着，只在文件末尾补一行 import。

## 证据与边界

> "In v4 you import Tailwind using a regular CSS `@import` statement, not using the `@tailwind` directives you used in v3:" —— Removed @tailwind directives

边界：这条只管入口 CSS 里的字面指令；`@apply` 在 v4 仍然存在（跨文件用要配 `@reference`，是另一条），不算违规。v3 项目里这三条本来就是对的，别拿本条去改没升级的仓库。判定要读文件位置：只认 CSS 文件里的真实指令，注释掉的、文档示例里的不算。

版本注记：该文档仓库 0 个 tag、0 个 release，正文随 `main` 分支走；`framework` 里的 4.3.3 取自站点源码 `package.json` 的 `tailwindcss ^4.3.3`，引用前先看 `snapshot` 日期。
