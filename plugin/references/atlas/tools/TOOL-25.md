---
id: TOOL-25
type: rule
stance: constraint
severity: P2
title: 用 `webServer` 让测试自己起服务
summary: 别要求人先手动开 dev server，再跑测试
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "@playwright/test@1.55.0"
snapshot: "2026-12-01"
evidence:
  - ref: playwright-docs
    loc: "Playwright 文档 / Configuring a web server"
    relation: quote
    note: 配置项名就是 webserver
    clause: "Configuring a web server"
    url: "https://playwright.dev/docs/test-webserver"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

在 Playwright 配置里用 `webServer` 让测试运行前自动起开发服务，而不是要求人先手动开 dev server。

## 为什么

文档「Configuring a web server」讲的就是这件事：用配置里的 `webserver` 属性，在测试期间启动开发服务器。手动起服务意味着 CI 里要写额外的等待与端口探测，本地也容易忘了开——失败会以「连接被拒绝」的形式出现，看着像测试写错。

## 体征

README 让人「先 `npm run dev`，再 `npx playwright test`」；CI 里用 `sleep 10` 等端口；测试里 `baseURL` 指向一个没人保证活着的服务。

## 修复

在 `playwright.config.ts` 里写 `webServer: { command: 'npm run dev', url: 'http://localhost:3000', reuseExistingServer: !process.env.CI }`，并设 `use.baseURL`。

## 正例反例

正例：配置里声明 `webServer`，`npx playwright test` 一条命令跑完全部。
反例：CI 步骤里先后台起服务、再 `sleep`、再跑测试。

## 证据与边界

> "Use the `webserver` property in your Playwright config to launch a development web server during the tests." —— Configuring a web server

边界：`reuseExistingServer` 在本地要开（复用已开着的服务更快），CI 里要关（避免连到上一轮残留的进程）。这条判的是「有没有让测试自带启动」，不是「必须用 dev 还是 build 产物」——CI 用生产构建更接近真实，命令换掉即可。
