---
id: TOOL-30
type: rule
stance: constraint
severity: P2
title: 一次性命令用 `pnpm dlx`
summary: 与 `npx` 对应；不落依赖、也不污染全局
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "pnpm@10"
snapshot: "2026-12-01"
evidence:
  - ref: pnpm-docs
    loc: "pnpm 文档 / pnpm dlx"
    relation: quote
    note: 一句话说清它与 install 的区别：拉取、热加载、执行，但不装成依赖
    clause: "pnpm dlx"
    url: "https://pnpm.io/cli/dlx"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

只在这次跑一下的 CLI 用 `pnpm dlx <包>`；要长期用的工具装进项目，别全局装。

## 为什么

文档对 `pnpm dlx` 的描述是：从 registry 拉包、不安装成依赖、热加载后执行它暴露的默认命令。这正好覆盖三类需求：一次性脚手架、临时格式转换、CI 里跑一次就不用的检查——都不用改动 `package.json`，也不用在机器上留全局命令。

## 体征

CI 里 `npx create-xxx`（在多包管理器混用的仓库里，npx 会走 npm 的缓存与版本）；或把一个只在 CI 用一次的 CLI 全局装进基础镜像；或脚本里跑某个 CLI，但 `package.json` 里查不到它。

## 修复

一次性：`pnpm dlx <pkg> <args>`；长期：`pnpm add -D <pkg>` 并在脚本里用 `pnpm exec` 调它。

## 正例反例

正例：`pnpm dlx create-vite my-app --template react`。
反例：`npm i -g some-cli` 之后在 CI 里调它。

## 证据与边界

> "Fetches a package from the registry without installing it as a dependency, hotloads it, and runs whatever default command binary it exposes." —— pnpm dlx

边界：`dlx` 每次都会解析最新版本，所以搭脚手架时想复现某次结果，得写清版本（`pnpm dlx create-vite@7 …`）。CI 里需要确定性时，把工具装进依赖用 `pnpm exec` 更稳。
