---
id: TOOL-58
type: rule
stance: constraint
severity: P1
title: v4 的主题配置写在 CSS 的 `@theme` 里，旧 JS 配置只能走 `@config`
summary: JS 配置不再自动读取，旧文件要显式 @config 引入
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "tailwindcss@4.3.3"
snapshot: "2026-12-01"
evidence:
  - ref: tailwind-docs
    loc: "Tailwind 文档 / Theme variables / What are theme variables?"
    relation: quote
    note: 主题变量就是「用 @theme 定义的 CSS 变量」，还决定生成哪些 utility
    clause: "@theme"
    url: "https://tailwindcss.com/docs/theme"
  - ref: tailwind-docs
    loc: "Tailwind 文档 / Using a JavaScript config file"
    relation: quote
    note: 一句话点明 v4 不再自动探测 JS 配置文件
    clause: "Using a JavaScript config file"
    url: "https://tailwindcss.com/docs/upgrade-guide#using-a-javascript-config-file"
  - ref: tailwind-docs
    loc: "Tailwind 文档 / Compatibility"
    relation: quote
    note: 文档把 @config 整节归入「只为 v3 兼容而存在」
    clause: "@config"
    url: "https://tailwindcss.com/docs/functions-and-directives#config-directive"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

v4 的主题与自定义配置写在 CSS 的 `@theme` 块里，作为 `--color-*`、`--font-*`、`--breakpoint-*` 这类主题变量；`tailwind.config.js` 不再被自动读取——要沿用旧 JS 配置，只能在入口 CSS 用 `@config` 显式引入，而 `@config` 是 v3 兼容手段，不是 v4 的常规配置位置。

## 为什么

文档把主题变量定义成「用 `@theme` 定义的特殊 CSS 变量」，它决定项目里生成哪些 utility；而 JS 配置文件只是保留下来做向后兼容，不再自动探测。失败方式很安静：`theme.extend` 里的颜色、字体、断点全都不存在，写出来的类名变成无效类，构建却成功。`@config` 之所以存在，文档说那一节的指令与函数「只为与 v3 兼容而存在」，是增量迁移的过渡。

## 体征

仓库里还留着 `tailwind.config.js`，刚改过 `theme.extend.colors` 但在 v4 里不生效；`@theme` 与 config 同时存在、只有一半值生效；或者有人「修好」了报错，做法是删掉 config 却没把值搬进 CSS。

## 修复

把 config 里的主题值逐项写成 `@theme` 里的 CSS 变量，命名跟着命名空间走（颜色 `--color-*`、字体 `--font-*`、断点 `--breakpoint-*`），搬完删掉配置文件。确实要整套沿用旧 JS 配置（旧插件、旧预设）时，在入口 CSS 用 `@config "../tailwind.config.js";` 显式引入。另外 `corePlugins`、`safelist`、`separator` 这三个选项 v4 不支持，safelist 改用 `@source inline()`。

## 正例反例

正例：`@import "tailwindcss";` 之后写 `@theme { --color-brand-500: oklch(0.62 0.19 259); }`，再用 `bg-brand-500`。
反例：继续在 `tailwind.config.js` 的 `theme.extend` 里加色板，CSS 一个字不改。

## 证据与边界

> "Theme variables are special CSS variables defined using the `@theme` directive that influence which utility classes exist in your project." —— Theme variables / What are theme variables?

> "JavaScript config files are still supported for backward compatibility, but they are no longer detected automatically in v4." —— Using a JavaScript config file

> "The following directives and functions exist solely for compatibility with Tailwind CSS v3.x." —— Compatibility

边界：不是「见到 `tailwind.config.js` 就错」。大型项目用 `@config` 一点点搬家是文档认可的做法，config 与 `@theme` 并存不算违规，看的是新值有没有写进 CSS。反过来 `@theme` 只放设计令牌：只想定义普通 CSS 变量、不要对应 utility 时该用 `:root`。
