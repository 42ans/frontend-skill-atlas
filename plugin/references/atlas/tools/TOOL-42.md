---
id: TOOL-42
type: rule
stance: constraint
severity: P1
title: vi.mock 工厂里不要引用文件级变量
summary: 工厂在 import 之前执行，外面声明的变量那时还没赋值
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "vitest@3.2.4"
snapshot: "2026-12-01"
evidence:
  - ref: vitest-docs
    loc: "Vitest 文档 / vi.mock"
    relation: quote
    note: API 文档明说工厂里不能用工厂外定义的变量
    clause: "vi.mock"
    url: "https://vitest.dev/api/vi#vi-mock"
  - ref: vitest-docs
    loc: "Vitest 文档 / vi.hoisted"
    relation: quote
    note: 提升到 import 之前执行，所以读不到 import 进来的变量
    clause: "vi.hoisted"
    url: "https://vitest.dev/api/vi#vi-hoisted"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

`vi.mock` 的工厂函数里只碰工厂内部定义的值或 `vi.hoisted` 的返回值，不要直接引用文件级变量。

## 为什么

文档写明 `vi.mock` 会被提升到文件顶部，总是在 import 之前执行，因此「工厂里不能使用任何在工厂外定义的变量」。外面写的 `const fetchUser = vi.fn()` 在工厂执行时还没赋值，工厂里捕获到的是空值，导入方拿到的假实现一调用就炸。共享 mock 要走 `vi.hoisted`：它先于 `vi.mock` 执行，并把工厂返回的值交回来。提升后的代码同样读不到 import 进来的变量——文档说这些变量此时还没定义。

## 体征

`vi.mock('./api.js', () => ({ fetchUser }))` 里的 `fetchUser` 是文件顶部声明的 `vi.fn()`，跑起来工厂返回 `{ fetchUser: undefined }`，用例报 `fetchUser is not a function`；把 `vi.mock` 挪到文件末尾也不管用；有时报 `Cannot access ... before initialization`。

## 修复

把共享值挪进 `const mocks = vi.hoisted(() => ({ fetchUser: vi.fn() }))`，工厂里写 `mocks.fetchUser`。不要提升行为时用 `vi.doMock`，但它只影响调用之后的动态 import，已经静态导入的模块改不动。

## 正例反例

正例：

```ts
const mocks = vi.hoisted(() => ({ fetchUser: vi.fn() }))
vi.mock('./api.js', () => ({ fetchUser: mocks.fetchUser }))
```

反例：

```ts
const fetchUser = vi.fn()
vi.mock('./api.js', () => ({ fetchUser }))
```

## 证据与边界

> "This also means that you cannot use any variables inside the factory that are defined outside the factory." —— Vitest 文档 / vi.mock

> "Running code before the imports means that you cannot access imported variables because they are not defined yet:" —— Vitest 文档 / vi.hoisted

边界：提升只作用于 `vi.mock` / `vi.unmock`，`vi.doMock` 不提升；工厂内部自己声明的变量本来就能用，本条管的是「工厂引用外部」。这条靠读代码判：扫描器只认 `vi.mock(` 这个调用，认不出工厂是否引用了外部作用域的变量，除非做作用域分析。
