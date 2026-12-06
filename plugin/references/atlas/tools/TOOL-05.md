---
id: TOOL-05
type: check
stance: constraint
severity: P2
title: 不要写 `%PUBLIC_URL%` 占位符
summary: Vite 里它不会被替换，只会变成字面路径
domain: tools
scope: [web]
platform: web
detect: scanner
source_tier: guideline
framework: "vite@7.1.0"
snapshot: "2026-12-01"
evidence:
  - ref: vite-docs
    loc: "Vite 文档 / `index.html` and Project Root"
    relation: quote
    note: 原句直接点了这个占位符「不必再写」
    clause: "index.html and Project Root"
    url: "https://vite.dev/guide/#index-html-and-project-root"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

Vite 项目的 HTML 里不要写 `%PUBLIC_URL%` 这类占位符：`index.html` 内的 URL 会被自动 rebase。

## 为什么

文档在解释 `index.html` 的地位时顺带说清：里面的 URL 会被自动 rebase，所以不需要 CRA 那套 `%PUBLIC_URL%` 占位符。占位符在 Vite 里不会被替换，只会作为一个字面路径留在产物里，表现为 404。

## 体征

`index.html` 里出现 `%PUBLIC_URL%`、`%ASSET_PATH%` 这类百分号包裹的占位符；或 `href="%PUBLIC_URL%/favicon.ico"`。它们多半是从 CRA 项目整体搬过来的，别的配置（`react-scripts`、`public/manifest.json`）也一起被搬了过来。

## 修复

把占位符直接换成以 `/` 开头的根绝对路径（`/favicon.ico`）。需要部署到子路径时改 `base`，让 rebase 去处理前缀，而不是用占位符补。

## 正例反例

正例：`<link rel="icon" href="/favicon.ico">`。
反例：`<link rel="icon" href="%PUBLIC_URL%/favicon.ico">`。

## 证据与边界

> "URLs inside `index.html` are automatically rebased so there's no need for special `%PUBLIC_URL%` placeholders." —— index.html and Project Root

边界：这条只管 Vite；CRA 项目里 `%PUBLIC_URL%` 是正常写法，扫描器只对含 Vite 痕迹（`vite.config.*` 或 `import.meta.env`）的项目报。占位符出现在非 HTML 的模板里不算——那属于别的构建链。
