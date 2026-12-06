---
id: TOOL-43
type: rule
stance: constraint
severity: P1
title: 假定时器开了要在 afterEach 里还原
summary: 假定时器一直接管到 useRealTimers 被调用
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "vitest@3.2.4"
snapshot: "2026-12-01"
evidence:
  - ref: vitest-docs
    loc: "Vitest 文档 / vi.useRealTimers"
    relation: quote
    note: 还原接口自己就是「把定时器还给原实现」
    clause: "vi.useRealTimers"
    url: "https://vitest.dev/api/vi#vi-userealtimers"
  - ref: vitest-docs
    loc: "Vitest 文档 / vi.useFakeTimers"
    relation: quote
    note: 接管范围是之后所有的定时器调用
    clause: "vi.useFakeTimers"
    url: "https://vitest.dev/api/vi#vi-usefaketimers"
  - ref: vitest-docs
    loc: "Vitest 文档 / Mocking · Dates"
    relation: quote
    note: 官方示例把还原写进 afterEach
    clause: "Mocking / Dates"
    url: "https://vitest.dev/guide/mocking#dates"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

用了 `vi.useFakeTimers()` 的测试文件要在收尾调用 `vi.useRealTimers()`（通常放 `afterEach`），别把假定时器留给下一个用例。

## 为什么

文档写 `vi.useFakeTimers()` 会把之后对定时器（`setTimeout`、`setInterval`、`setImmediate`、`Date` 等）的调用全部接管，直到 `vi.useRealTimers()` 被调用。还原时把定时器还给原实现，并丢弃之前排队的定时器。少了这一步，同文件后续用例的 `setTimeout` 不再按真实时钟触发，`Date.now()` 停在 `setSystemTime` 设的时刻——症状随执行顺序变化。

## 体征

单个用例跑是绿的，整文件跑就红；后一个用例里的 `setTimeout` 回调永远不执行；`Date.now()` 返回测试里设死的日期；换一下用例顺序，失败跟着换位置。

## 修复

成对写：`beforeEach(() => { vi.useFakeTimers() })` 配 `afterEach(() => { vi.useRealTimers() })`。`advanceTimersByTime` 只在假定时器生效期间推进时间，别在还原之后调。

## 正例反例

正例：开假定时器的那个 `describe` 里同时写 `afterEach(() => { vi.useRealTimers() })`。

反例：只在第一个用例里 `vi.useFakeTimers()`，没有对应的还原，后面的用例共用同一套假时钟。

## 证据与边界

> "When timers have run out, you may call this method to return mocked timers to its original implementations. All timers that were scheduled before will be discarded." —— Vitest 文档 / vi.useRealTimers

> "To enable mocking timers, you need to call this method. It will wrap all further calls to timers" —— Vitest 文档 / vi.useFakeTimers

> "restoring date after each test run" —— Vitest 文档 / Mocking · Dates

边界：官方 Dates 示例就是把 `vi.useRealTimers()` 写进 `afterEach`（示例注释即上一条引文），但 API 文档本身只描述接管与还原的机制，没有规定必须挂在哪个钩子。与 React `act` 的配合不在这几份文档里，本条不判。
