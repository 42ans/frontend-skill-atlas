---
id: TOOL-40
type: rule
stance: constraint
severity: P1
title: 登录只做一次，状态文件不进版本库
summary: 一次登录存成 storageState，比每个用例重登又快又稳
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "@playwright/test@1.55.0"
snapshot: "2026-12-01"
evidence:
  - ref: playwright-docs
    loc: "Playwright 文档 / Authentication / Introduction"
    relation: quote
    note: 文档把「隔离」和「复用已有认证状态」写在同一段里
    clause: "Authentication / Introduction"
    url: "https://playwright.dev/docs/auth"
  - ref: playwright-docs
    loc: "Playwright 文档 / Authentication / Core concepts"
    relation: quote
    note: 同一页紧接着用 danger 块提醒这个状态文件就是凭据
    clause: "Authentication / Core concepts"
    url: "https://playwright.dev/docs/auth"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

需要登录的用例不要在测试体里重跑登录流程：登录只在 setup project 里做一次，用 `storageState` 把浏览器状态存成文件，各 project 用 `use.storageState` 读回；这个文件里有 cookie 与 header，不能提交进版本库。

## 为什么

文档把两件事放在同一段：测试跑在隔离的 browser context 里（可重现），以及可以加载已有的认证状态（免掉每个用例的登录）。复用之所以成立，是因为认证状态本来就是一个可序列化的东西——cookie、local storage、IndexedDB 都能存下来再灌进新 context。每个用例各登一次，等于把整条 UI 登录链路重复几十遍：慢，而且把登录页的偶发抖动扩散到整个套件。而这份状态文件是凭据本身：文档专门用 danger 块说它可能含可被用来冒充你或测试账号的 cookie 与 header，并明确不建议提交到任何仓库。

## 体征

每个 spec 的 `beforeEach` 里都 `goto('/login')` 再填表单、点提交；`git ls-files` 里能看到 `playwright/.auth/user.json`，review 的 diff 里带 cookie；CI 整套跑时失败集中在登录步骤，像是被限流；多个 project 各自登录一遍，套件时间随用例数线性涨。

## 修复

建 `tests/auth.setup.ts`，登录成功后 `await page.context().storageState({ path: authFile })`；config 里加一个 `{ name: 'setup', testMatch: /.*\.setup\.ts/ }` 的 project，业务 project 用 `use: { storageState: 'playwright/.auth/user.json' }` 并声明 `dependencies: ['setup']`；把 `playwright/.auth` 写进 `.gitignore`，状态过期就删掉重建。多个角色就多跑几个 setup，再按文件或 describe 用 `test.use({ storageState: … })` 各自指定。

## 正例反例

正例：一份 `auth.setup.ts` 登录一次写 `playwright/.auth/user.json`，所有业务 project 指同一份，`.gitignore` 里有 `playwright/.auth`。
反例：每个用例开头走一遍登录表单；把 `user.json` 提交进仓库让 CI 直接用。

## 证据与边界

> "Tests can load existing authenticated state. This eliminates the need to authenticate in every test and speeds up test execution." —— Playwright 文档 / Authentication / Introduction

> "The browser state file may contain sensitive cookies and headers that could be used to impersonate you or your test account. We strongly discourage checking them into private or public repositories." —— Playwright 文档 / Authentication / Core concepts

边界：复用一份状态的默认前提是测试不改服务端状态；文档给「用例会互相改同一账号数据」的情况单列了每个 worker 一套账号的写法，共用一份状态会串味（见 TOOL-41）。状态文件会过期，过期表现为「登录态突然没了」，要删掉重建而不是在用例里加重试。登录信息若存在 sessionStorage，`storageState` 覆盖不到——文档明说没有持久化它的 API，要另写 init script。这条管不到凭据怎么发给你，只要求生成、复用、不提交这条链。
