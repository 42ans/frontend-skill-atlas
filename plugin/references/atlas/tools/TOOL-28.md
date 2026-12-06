---
id: TOOL-28
type: rule
stance: constraint
severity: P2
title: 失败重试时靠 trace 看现场
summary: CI 首次重试自动采 trace；没有它就是「重跑一次就好了」
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "@playwright/test@1.55.0"
snapshot: "2026-12-01"
evidence:
  - ref: playwright-docs
    loc: "Playwright 文档 / Best Practices > Debugging on CI"
    relation: quote
    note: 默认策略写在文档里：CI + 首次重试
    clause: "Best Practices > Debugging on CI"
    url: "https://playwright.dev/docs/best-practices"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

在配置里打开 trace（`trace: 'on-first-retry'` 或等价设置），让 CI 上失败的用例在首次重试时留下现场。

## 为什么

文档「Debugging on CI」说明了默认行为：trace 在 Playwright 配置里设置，默认在 CI 上某个用例首次重试时采集。它把失败那一刻的 DOM 快照、网络、控制台和每一步截图串成时间线——否则「本地过、CI 红」只能靠加日志猜。

## 体征

CI 红了一跑，日志只有一行断言失败；没人知道失败前页面长什么样；团队的处理办法是「重跑一次，过了就算了」。

## 修复

配置里开 trace（CI 用 `on-first-retry`，本地按需 `on`），并确认 CI 把 `test-results/` 当产物上传；看报告用 `npx playwright show-trace`。

## 正例反例

正例：失败用例的 CI 产物里带 trace，下载后能逐步回放。
反例：失败后只拿到退出码与断言消息。

## 证据与边界

> "Traces are configured in the Playwright config file and are set to run on CI on the first retry of a failed test." —— Best Practices > Debugging on CI

边界：trace 有开销，别在本地默认全开；`on-first-retry` 的前提是配置了 `retries`，两者要一起设。这条判的是「失败可复现」，不是「必须开 retries」——不重试但留 trace 也可行。
