---
id: TOOL-26
type: check
stance: constraint
severity: P1
title: 不在测试里等固定时长
summary: `waitForTimeout` 只买来两个结果：慢，或者偶发红
domain: tools
scope: [web]
platform: web
detect: scanner
source_tier: guideline
framework: "@playwright/test@1.55.0"
snapshot: "2026-12-01"
evidence:
  - ref: playwright-docs
    loc: "Playwright 文档 / Page.waitForTimeout"
    relation: quote
    note: API 文档自己写了「不要等固定时长」
    clause: "Page.waitForTimeout"
    url: "https://playwright.dev/docs/api/class-page#page-wait-for-timeout"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

测试里不要用 `page.waitForTimeout(…)` 这类固定等待；改成会自己等条件的定位器动作与断言。

## 为什么

API 文档对这一节写得很直：不要等固定时长，因为按时间等的测试天生不稳定，应当改用会自动等待的 Locator 动作与 web 断言。固定等待有两个失败方向——等短了偶发红，等长了整体变慢；而真正要等的条件（元素可见、网络空闲、断言成立）本来就由断言自己负责。

## 体征

测试里出现 `waitForTimeout(500)`、`sleep(1)`；为了修一个偶发失败，把等待时间从 500 加到 2000；CI 里同一套用例时红时绿，重跑就好。

## 修复

把「先等一会儿再断言」改成直接把断言写出来（断言自带重试，见 TOOL-28）；确实要等状态就等具体条件（可见、可用、URL 变化），不要等时间。

## 正例反例

正例：点完直接 `await expect(page.getByRole('dialog')).toBeVisible()`。
反例：`await page.waitForTimeout(1000)` 之后再断言。

## 证据与边界

> "Never wait for timeout in production. Tests that wait for time are inherently flaky. Use [Locator] actions and web assertions that wait automatically." —— Page.waitForTimeout

边界：扫描只认 `waitForTimeout(` 这个字面调用，认不出自定义的 `sleep()` 包装——那要人按本条判。调试时临时插一个等待不算违规，但不要提交。
