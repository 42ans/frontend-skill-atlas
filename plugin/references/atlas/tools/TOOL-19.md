---
id: TOOL-19
type: rule
stance: constraint
severity: P2
title: Vitest 装成 devDependency
summary: 不要全局装，也别每次 npx 现场拉一份
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "vitest@3.2.4"
snapshot: "2026-12-01"
evidence:
  - ref: vitest-docs
    loc: "Vitest 文档 / Adding Vitest to Your Project"
    relation: quote
    note: 官方给的第一步就是装进项目
    clause: "Adding Vitest to Your Project"
    url: "https://vitest.dev/guide/#adding-vitest-to-your-project"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

把 `vitest` 作为开发依赖装进项目（`npm install -D vitest`），在 `package.json` 里配一个 `test` 脚本。

## 为什么

文档「Adding Vitest to Your Project」的第一步就是这条命令：装进项目，而不是全局。装进项目意味着版本写进 lockfile、每个人和 CI 拿到同一版；全局装或每次 `npx` 拉新版本，测试结果会随安装方式漂移。

## 体征

仓库里没有 `vitest` 依赖，测试靠 `npx vitest` 现场下载；或 `package.json` 里没有 `test` 脚本，跑测试要人记完整命令；不同人本地 vitest 版本不一致。

## 修复

`npm install -D vitest`，在 `scripts` 里加 `"test": "vitest run"`（CI 用）与 `"test:watch": "vitest"`（本地用，见 TOOL-23）。

## 正例反例

正例：`devDependencies` 里有 `vitest`，`npm test` 可复现。
反例：README 让人「先 `npx vitest`，再装一下 jsdom」。

## 证据与边界

> "npm install -D vitest" —— Adding Vitest to Your Project

边界：这是 pnpm / yarn 也通用的位置（换成对应 add 命令）。测试跑在 CI 时 `npx` 也许能过，但那等于每次现场拉版本、跳过 lockfile——本条判的是这一点。
