---
id: TOOL-29
type: rule
stance: constraint
severity: P2
title: 开发依赖用 `pnpm add -D`
summary: 装错栏位会让生产镜像带上测试与构建工具
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "pnpm@10"
snapshot: "2026-12-01"
evidence:
  - ref: pnpm-docs
    loc: "pnpm 文档 / pnpm add > --save-dev, -D"
    relation: quote
    note: 文档对这一 flag 的定义就一句
    clause: "pnpm add --save-dev"
    url: "https://pnpm.io/cli/add"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

只用于开发与构建的包用 `pnpm add -D` 装，运行时需要的包用 `pnpm add` 装。

## 为什么

文档对 `-D` 的定义很直接：把指定包装成 `devDependencies`。这条区分不是洁癖——生产安装（`--prod`）会跳过 `devDependencies`，装错栏位要么让生产镜像带上测试框架，要么让运行时缺包。

## 体征

测试框架、Lint、构建器被写进 `dependencies`；或者反过来，运行时真的 `import` 的库（日期处理、请求库）被塞进 `devDependencies`，部署后报找不到模块。

## 修复

按「生产运行时要不要它」归类：不要的（vitest、playwright、eslint、构建器）用 `-D`；要的（UI 框架、请求库、状态库）用普通 `add`。

## 正例反例

正例：`pnpm add -D vitest @playwright/test`，运行时依赖单独 `pnpm add`。
反例：`pnpm add vitest`——生产镜像里多出一整套测试工具。

## 证据与边界

> "Install the specified packages as `devDependencies`." —— pnpm add > --save-dev, -D

边界：单仓库里给某个 workspace 包装依赖时，`-D` 的归属是那个包自己的 `package.json`，不是根——用 `--filter` 指定包名，别在根上一装了之。
