---
id: TOOL-22
type: rule
stance: constraint
severity: P2
title: 覆盖率不在 Vitest 核心里
summary: 要另装 coverage-v8，否则 `--coverage` 报缺包
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "vitest@3.2.4"
snapshot: "2026-12-01"
evidence:
  - ref: vitest-docs
    loc: "Vitest 文档 / Coverage Providers"
    relation: quote
    note: 覆盖率是可选支持，默认提供者是 v8
    clause: "Coverage Providers"
    url: "https://vitest.dev/guide/coverage.html"
  - ref: vitest-docs
    loc: "Vitest 文档 / Coverage Providers"
    relation: quote
    note: 要跑 v8 覆盖率就得装这个包
    clause: "Coverage Providers"
    url: "https://vitest.dev/guide/coverage.html"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

要出覆盖率，先装 `@vitest/coverage-v8`（默认提供者是 v8），再在命令行加 `--coverage`。

## 为什么

文档在「Coverage Providers」里说清了两件事：v8 与 istanbul 两种支持都是可选的，默认用 v8；要跑 v8 覆盖率就装 `@vitest/coverage-v8`。覆盖率不在核心包里，所以「配了 `test.coverage.enabled` 却跑不起来」通常是缺这个包，而不是配置写错。

## 体征

`vitest run --coverage` 报找不到 coverage provider / 提示装包；CI 里覆盖率步骤永远 0%；或者装了 istanbul 提供者却没在配置里把 `provider` 切过去。

## 修复

`npm i -D @vitest/coverage-v8`，配置里可显式写 `coverage: { provider: 'v8' }`，命令行加 `--coverage`。要换 istanbul 就装 `@vitest/coverage-istanbul` 并把 provider 改掉。

## 正例反例

正例：装 v8 提供者，`test:coverage` 脚本里写 `vitest run --coverage`。
反例：只加 `--coverage` 参数，以为核心里自带。

## 证据与边界

> "Both `v8` and `istanbul` support are optional. By default, `v8` will be used." —— Coverage Providers
> "npm i -D @vitest/coverage-v8" —— Coverage Providers

边界：覆盖率数字本身不是质量判据——本库没有「覆盖率要到多少」的出处，这里只判「能不能出」。`--coverage` 与 `coverage.enabled` 两种开法都合法，选一种并写进脚本即可。
