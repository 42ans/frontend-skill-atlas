---
id: TOOL-59
type: rule
stance: constraint
severity: P1
title: Vite 项目接入 v4 用 `@tailwindcss/vite` 插件，不是 postcss 里的 `tailwindcss`
summary: postcss 配置里那行 tailwindcss 在 v4 已不是插件
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "tailwindcss@4.3.3"
snapshot: "2026-12-01"
evidence:
  - ref: tailwind-docs
    loc: "Tailwind 文档 / Using Vite"
    relation: quote
    note: Vite 一节直接建议从 PostCSS 插件迁到专用 Vite 插件
    clause: "Using Vite"
    url: "https://tailwindcss.com/docs/upgrade-guide#using-vite"
  - ref: tailwind-docs
    loc: "Tailwind 文档 / Using PostCSS"
    relation: quote
    note: 这句话解释了为什么旧的 postcss 配置会失效——插件换了包
    clause: "Using PostCSS"
    url: "https://tailwindcss.com/docs/upgrade-guide#using-postcss"
  - ref: tailwind-docs
    loc: "Tailwind 文档 / Using PostCSS"
    relation: quote
    note: 导入与前缀在 v4 自带，postcss-import / autoprefixer 可以撤
    clause: "Using PostCSS"
    url: "https://tailwindcss.com/docs/upgrade-guide#using-postcss"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

Vite 项目接入 v4 用 `@tailwindcss/vite` 插件：`vite.config` 里 `import tailwindcss from "@tailwindcss/vite"`，再放进 `plugins: [tailwindcss()]`；postcss 配置里那行 `tailwindcss` 在 v4 指不到插件——PostCSS 插件搬到了 `@tailwindcss/postcss` 包，v3 那个 `tailwindcss` 包不再是 PostCSS 插件。

## 为什么

升级指南在 Vite 一节的原话是建议从 PostCSS 插件迁到专用的 Vite 插件，理由是性能与开发体验；PostCSS 一节又交代了包的位置变了：v3 里 `tailwindcss` 这个包本身就是 PostCSS 插件，v4 里 PostCSS 插件住进了 `@tailwindcss/postcss`。所以照着 v3 教程写的 `postcss.config.mjs`（`plugins: { tailwindcss: {} }`）在 v4 下指不到插件，构建在加载 PostCSS 插件这一步失败，或者干脆没生成 CSS。

## 体征

`vite.config.ts` 里没有 `tailwindcss()`，样式全靠 `postcss.config.mjs` 的 `tailwindcss: {}`；装的是 v4 的 `tailwindcss`，postcss 配置却一行没改；升级后报 PostCSS 插件解析/加载类错误，或 `app.css` 里写什么都不产出；同时装了 `@tailwindcss/postcss` 但仍写着旧键名。

## 修复

装 `tailwindcss` 与 `@tailwindcss/vite`，在 `vite.config.ts` 里 import 插件并放进 `plugins` 数组（位置没有要求，跟着其它插件即可）；再把 postcss 配置里的 `tailwindcss` 项删掉——如果那个 `postcss.config.mjs` 只为 Tailwind 存在，整个文件可以删。项目里还挂着 `postcss-import`、`autoprefixer` 的，文档说 v4 已自己处理导入与前缀，这两项可以撤。

## 正例反例

正例：`vite.config.ts` 里 `plugins: [tailwindcss()]`，没有 `postcss.config`。
反例：`vite.config.ts` 什么都不加，只在 `postcss.config.mjs` 写 `plugins: { tailwindcss: {} }`。

## 证据与边界

> "If you're using Vite, we recommend migrating from the PostCSS plugin to our new dedicated Vite plugin for improved performance and the best developer experience:" —— Using Vite

> "In v3, the `tailwindcss` package was a PostCSS plugin, but in v4 the PostCSS plugin lives in a dedicated `@tailwindcss/postcss` package." —— Using PostCSS

> "Additionally, in v4 imports and vendor prefixing is now handled for you automatically, so you can remove `postcss-import` and `autoprefixer` if they are in your project:" —— Using PostCSS

边界：非 Vite 的打包器不适用这条——文档给的对应写法是 PostCSS 走 `@tailwindcss/postcss`、CLI 走 `@tailwindcss/cli`，别把 Vite 插件当成通用答案。Vite 里同时保留 PostCSS 通道也不算错（Tailwind 只被其一处理时），判的是「有没有专用插件、有没有指旧的插件包名」。
