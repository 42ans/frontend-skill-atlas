---
id: TOOL-09
type: tell
stance: constraint
severity: P2
title: 生产构建默认按 Baseline 出包
summary: 默认目标已经是现代浏览器，要支持更老的得显式调低
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "vite@7.1.0"
snapshot: "2026-12-01"
evidence:
  - ref: vite-docs
    loc: "Vite 文档 / Build / Browser Compatibility"
    relation: quote
    note: 默认目标写死在文档里，不是「看情况」
    clause: "Building for Production > Browser Compatibility"
    url: "https://vite.dev/guide/build#browser-compatibility"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

生产构建默认按 Baseline Widely Available 的浏览器出包；要覆盖更老的浏览器，显式配置 `build.target` 去调低。

## 为什么

文档在「Browser Compatibility」里写明默认假设：产物面向 Baseline Widely Available 里的现代浏览器。这意味着语法转换的下限已经定在某个版本上——再老的浏览器不会被默认照顾。要让老浏览器也能跑，得自己在配置里降 target，或另外走 legacy 插件，而不是指望构建器兜底。

## 体征

上线后老设备报语法错误（`Unexpected token`、可选链/空值合并不被识别）；或反过来，为一个已经不支持的浏览器加了一堆无用的 polyfill，把包体积撑大。

## 修复

先写下目标浏览器，再在 `vite.config` 里设 `build.target`；需要覆盖 Baseline 之外的极老浏览器时，按文档指的路另装 `@vitejs/plugin-legacy`，不要靠手写 polyfill 逐个补。

## 正例反例

正例：目标写清楚「最近两年主流浏览器」，配置保持默认，不额外引入降级。
反例：没写目标，看到某台老机器白屏就随手加全局 polyfill。

## 证据与边界

> "By default, the production bundle assumes a modern browser that is included in the [Baseline](https://web-platform-dx.github.io/web-features/) Widely Available targets." —— Browser Compatibility

边界：这条是「默认值是什么」，不是「你该支持到哪」——支持范围要项目自己定。开发服务器与生产构建的目标不同（开发期按 esnext 不降级），所以「开发时能跑」不能当作生产兼容性的证据。
