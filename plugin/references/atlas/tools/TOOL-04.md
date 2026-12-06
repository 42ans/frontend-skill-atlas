---
id: TOOL-04
type: rule
stance: constraint
severity: P2
title: `index.html` 在 Vite 里是入口，不是静态壳
summary: 它被当作源码、进模块图；挪进 public/ 就丢了整套解析
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "vite@7.1.0"
snapshot: "2026-12-01"
evidence:
  - ref: vite-docs
    loc: "Vite 文档 / `index.html` and Project Root"
    relation: quote
    note: 文档一句说清它的地位：源码 + 模块图
    clause: "index.html and Project Root"
    url: "https://vite.dev/guide/#index-html-and-project-root"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

在 Vite 项目里，`index.html` 放在项目根、当作源码处理：它属于模块图，里面的 `<script type="module">` 会被解析与打包。

## 为什么

文档的「`index.html` and Project Root」一节明说它被当作源码、是模块图的一部分，并解释为什么它不塞进 `public`：开发期 Vite 是个服务器，`index.html` 就是应用的入口。理解了这一层，才不会把它当成「构建产物之外的静态壳」。

## 体征

把 `index.html` 挪进 `public/`、或对模板引擎另写一份入口；项目里所有脚本靠 `main.js` 里 `document.createElement` 注入；`<script type="module">` 的 `src` 写的是构建后路径而不是源码路径。

## 修复

`index.html` 放回根目录，入口脚本写成 `<script type="module" src="/src/main.ts"></script>`；多页应用就多放几个 `.html` 当入口。

## 正例反例

正例：根目录的 `index.html` 引 `/src/main.tsx`，构建时由 Vite 解析成哈希后的产物。
反例：`index.html` 放在 `public/` 里，指望它在构建时被处理。

## 证据与边界

> "Vite treats `index.html` as source code and part of the module graph." —— index.html and Project Root

边界：这条是 Vite 的模型，不是 HTML 的通用规律。别的构建工具（Webpack、Parcel）对入口的定义不同，别把这条套过去；多页应用与自定义 `root` 的情况下入口位置会变，仍以文档的 root 说明为准。
