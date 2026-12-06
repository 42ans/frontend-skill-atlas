---
id: TOOL-20
type: rule
stance: constraint
severity: P2
title: Vitest 默认只收 `.test.` 与 `.spec.` 文件
summary: 名字不合规的测试不会报错，只会被静默跳过
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "vitest@3.2.4"
snapshot: "2026-12-01"
evidence:
  - ref: vitest-docs
    loc: "Vitest 文档 / Writing Tests"
    relation: quote
    note: 文档直接写默认收集规则
    clause: "Writing Tests"
    url: "https://vitest.dev/guide/#writing-tests"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

测试文件的文件名里要含 `.test.` 或 `.spec.`；否则默认不会被 Vitest 收集。

## 为什么

文档在「Writing Tests」里写明默认规则：文件名必须含 `.test.` 或 `.spec.`。这类「默认不收集」的失败最难查——测试文件写得再对，跑起来也显示 0 个用例，CI 一路绿，却什么都没测。

## 体征

测试文件叫 `button.spec.tsx` 正常，叫 `button.tests.tsx` 或 `test-button.tsx` 时，`vitest run` 报 0 个文件；CI 的测试步骤「通过」但耗时接近 0。

## 修复

按 `*.test.ts` / `*.spec.ts` 命名；确实要放别处，就在配置里显式写 `test.include`，别靠猜。

## 正例反例

正例：`button.test.tsx`、`api.spec.ts`。
反例：`buttonTests.tsx`——语法没问题，只是永远不会被跑。

## 证据与边界

> "By default, tests must contain `.test.` or `.spec.` in their file name." —— Writing Tests

边界：这条只说默认值，不说「必须这样命名」——改 `test.include` 是合法做法，但要显式改，不能让「默认没收集」当成「没有测试」。同理，`vitest run` 报 0 个文件时不要当成通过。
