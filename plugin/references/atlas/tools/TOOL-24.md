---
id: TOOL-24
type: rule
stance: constraint
severity: P2
title: Playwright 用官方脚手架初始化
summary: 它会把配置、示例与浏览器安装一起建好
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "@playwright/test@1.55.0"
snapshot: "2026-12-01"
evidence:
  - ref: playwright-docs
    loc: "Playwright 文档 / Installation > Using npm, yarn or pnpm"
    relation: quote
    note: 文档给的初始化就是这条
    clause: "Installation"
    url: "https://playwright.dev/docs/intro"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

新项目用 `npm init playwright@latest` 初始化测试工程，而不是手写依赖与配置文件。

## 为什么

文档的安装一节按包管理器分列，npm 下给的就是这条命令。脚手架一次把配置、`tests/` 示例、浏览器安装提示做齐——这些手拼时最容易漏的是「装了 `@playwright/test` 却没装浏览器二进制」，症状是测试一跑就提示缺可执行文件。

## 体征

`package.json` 里只有 `@playwright/test`，没有 `playwright.config.ts`；跑测试报「Executable doesn't exist」；`tests/` 是空的，示例被删了却没补第一条用例。

## 修复

在仓库根执行 `npm init playwright@latest`，按提示选 TS/JS 与是否加 GitHub Actions；已装过依赖就先删掉手写的半套配置，避免两份配置并存。

## 正例反例

正例：脚手架生成 `playwright.config.ts` 与 `tests/example.spec.ts`，`npx playwright test` 直接过。
反例：手写 `devDependencies` 后直接 `npx playwright test`，报缺浏览器。

## 证据与边界

> "npm init playwright@latest" —— Installation > Using npm, yarn or pnpm

边界：已有测试工程再加 Playwright（例如 Vitest 已就位）时，可以只装 `@playwright/test` 并手写配置——但那时同样要跑 `npx playwright install` 装浏览器。这条判的是新建工程的首步，不是「一律不许手写配置」。
