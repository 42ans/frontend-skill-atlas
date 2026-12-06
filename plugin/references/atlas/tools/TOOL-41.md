---
id: TOOL-41
type: tell
stance: suggestion
title: 用例要能单独跑，不靠前一个用例的残留
summary: 顺序一换就红，说明状态藏在用例之间
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "@playwright/test@1.55.0"
snapshot: "2026-12-01"
evidence:
  - ref: playwright-docs
    loc: "Playwright 文档 / Parallelism / Parallelize tests in a single file"
    relation: quote
    note: 并行用例是独立进程，共享不了任何状态或全局变量
    clause: "Parallelism / Parallelize tests in a single file"
    url: "https://playwright.dev/docs/test-parallel"
  - ref: playwright-docs
    loc: "Playwright 文档 / Parallelism / Serial mode"
    relation: quote
    note: 文档对串行模式的评价是不推荐，理由正是用例应当彼此隔离
    clause: "Parallelism / Serial mode"
    url: "https://playwright.dev/docs/test-parallel"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

每个 test 自带干净的 context 与自建的数据：页面从 `page` fixture 来，登录态走 `storageState` 或 fixture，数据在 `beforeEach` 里建、在用例结束前清。同一个用例单独跑、乱序跑、分片到别的机器上，结果都该一样。

## 为什么

文档两条线指向同一件事：并行用例跑在各自独立的 worker 进程里，彼此无法共享任何状态或全局变量；而把流程标成 serial 串起来，文档的评价是不推荐——更好的做法是让每个用例彼此隔离、能独立运行。靠顺序的用例一旦开并行或分片，失败会以「别的用例改了数据」的形式出现在离现场很远的地方；而单文件默认按声明顺序跑，顺序依赖在本地看起来一直是好的，这正是它难被发现的原因。

## 体征

文件顶层 `let page`，`beforeAll` 里 `browser.newPage()`，各用例接着用同一个页面；用例 B 依赖用例 A 刚建的那条数据，单独跑 B 就红；整片业务流程标成 `test.describe.configure({ mode: 'serial' })`；调整用例顺序或重命名文件后红一片，重跑整个文件才绿。

## 修复

把共享页面换回 per-test 的 `page`；跨用例的准备放 fixture（按共享范围选用例级或 worker 级），数据用唯一标识（worker index 或随机后缀）在 `beforeEach` 里自建、`afterEach` 里清；实在拆不开的用例组才标 serial，并单独跑、不进分片。登录这类重准备走 `storageState`，不要在每个用例里重放（见 TOOL-40）。

## 正例反例

正例：每个用例用默认 `page`，测试数据在 `beforeEach` 里用带随机后缀的名字创建，用例结束删掉。
反例：`let page` 加 `beforeAll` 建一次，用例之间靠前一个用例留下的列表项继续点。

## 证据与边界

> "Note that parallel tests are executed in separate worker processes and cannot share any state or global variables." —— Playwright 文档 / Parallelism / Parallelize tests in a single file

> "Using serial is not recommended. It is usually better to make your tests isolated, so they can be run independently." —— Playwright 文档 / Parallelism / Serial mode

边界：这是建议不是禁令——确实拆不开的流程（多步向导、跨角色交接）用 serial 是文档承认的用法，代价是不能并行、一处失败会连带跳过后续用例。单文件默认按声明顺序执行，所以顺序依赖只有在开 `fullyParallel` 或分片时才暴露。worker 级 fixture 是文档给的正规共享口径，和本条要挡的「用例之间偷偷传状态」不是一回事；用例与外部服务之间共享的数据也不在本条射程内。
