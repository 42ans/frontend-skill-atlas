---
id: TOOL-44
type: tell
stance: suggestion
title: 多环境测试用 test.projects 分项目
summary: node 与 jsdom 各成一个项目，环境各写各的
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "vitest@3.2.4"
snapshot: "2026-12-01"
evidence:
  - ref: vitest-docs
    loc: "Vitest 文档 / Test Projects · Defining Projects"
    relation: quote
    note: 一个进程里可以定义多套项目配置；项目页开头还标了 workspace 自 3.2 起改名
    clause: "test.projects"
    url: "https://vitest.dev/guide/projects#defining-projects"
  - ref: vitest-docs
    loc: "Vitest 文档 / Test Projects · Configuration"
    relation: quote
    note: 项目不继承根配置，environment / include 必须写在各项目里
    clause: "test.projects"
    url: "https://vitest.dev/guide/projects#configuration"
  - ref: vitest-docs
    loc: "Vitest 文档 / Test Projects · Defining Projects"
    relation: quote
    note: 名字重复会直接抛错；项目也不支持全部配置项
    clause: "test.projects"
    url: "https://vitest.dev/guide/projects#defining-projects"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

同时要 node 与 jsdom 两套环境时，在根配置的 `test.projects` 里各声明一个 project，并在 project 内写自己的 `environment` 与 `include`。

## 为什么

文档：projects 让一个 Vitest 进程里定义多套项目配置，正适合跑不同配置的用例。项目配置的选项不会从根配置继承，所以 `environment`、`include` 要写在各项目自己身上；项目名必须唯一，否则 Vitest 直接抛错。项目也不支持全部配置项，项目配置文件里用 `defineProject` 而不是 `defineConfig`，让类型把不支持项标出来。

## 体征

一个 `vitest.config.ts` 只写了一个 `environment`，node 用例与 DOM 用例共用它；靠环境变量或注释在用例里临时切换；配置里还留着旧名字 `workspace`。

## 修复

根配置里写 `test.projects`，每项自带 `name`、`environment`、`include`：

```ts
export default defineConfig({
  test: {
    projects: [
      { test: { name: 'node', environment: 'node', include: ['tests/**/*.node.test.ts'] } },
      { test: { name: 'jsdom', environment: 'jsdom', include: ['tests/**/*.dom.test.ts'] } },
    ],
  },
})
```

项目有独立配置文件时用 `defineProject`；要共用选项就自己 `mergeConfig`，别指望根配置自动下发。

## 正例反例

正例：上面 `projects` 数组两项，`name` 不重复，`environment` 各写各的。

反例：一份 config 写死 `environment: 'jsdom'`，把 node 用例也丢进同一份 `include`。

## 证据与边界

> "Vitest provides a way to define multiple project configurations within a single Vitest process." —— Vitest 文档 / Test Projects · Defining Projects

> "None of the configuration options are inherited from the root-level config file." —— Vitest 文档 / Test Projects · Configuration

> "All projects must have unique names; otherwise, Vitest will throw an error." —— Vitest 文档 / Test Projects · Defining Projects

边界：文档把 `workspace` 标成同一功能的新名字（自 3.2 起弃用、由 `projects` 取代），所以旧配置该跟着改名。要不要按 monorepo 拆项目、拆几个，这些文档没给判断标准，本条也不给；根 `vitest.config` 本身不算项目（文档 warning），只在根里配 reporters / coverage 这类全局项。
