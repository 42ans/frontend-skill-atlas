---
id: TOOL-21
type: rule
stance: constraint
severity: P2
title: 测 DOM 要显式换测试环境
summary: 默认是 node，没有 document；要测组件就显式切环境
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "vitest@3.2.4"
snapshot: "2026-12-01"
evidence:
  - ref: vitest-docs
    loc: "Vitest 文档 / Test Environment"
    relation: quote
    note: 默认值就一个词，但决定能不能 render
    clause: "Test Environment"
    url: "https://vitest.dev/guide/environment.html"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

要测 DOM 相关的组件，就把 `test.environment` 显式设成 `jsdom` 或 `happy-dom`；默认环境是 `node`，里面没有 `document`。

## 为什么

文档「Test Environment」一句话给出默认值：`node`。默认环境里没有 `window`、`document`，`render` 一调用就抛「document is not defined」。这不是库不兼容，是环境没切。

## 体征

组件测试报 `ReferenceError: document is not defined`；或为了绕过去，在测试里手写一堆 `globalThis.document = …` 的假对象；也可能在配置里设了环境但只对某些文件生效，于是同一套测试里一半能跑一半不能。

## 修复

在 `vitest.config.ts` 里写 `test: { environment: 'jsdom' }`（或 `happy-dom`），并把它装成开发依赖；只在个别文件需要时用文件顶部的 `// @vitest-environment jsdom` 注释。

## 正例反例

正例：配置里一行 `environment: 'jsdom'`，组件测试直接 `render(<Button />)`。
反例：测试里手动造 `document`，再断言「元素存在」。

## 证据与边界

> "`node` is default environment" —— Test Environment

边界：纯逻辑（工具函数、数据处理）在 node 环境跑更快，不需要切——别为了让所有测试「统一」而把整个项目都切到 jsdom。环境是每个项目/每个文件的一档设置，不是全局风格。
