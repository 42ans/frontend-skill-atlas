---
id: TOOL-23
type: rule
stance: constraint
severity: P2
title: CI 里用 `vitest run`，别用裸 `vitest`
summary: 裸命令在本地进 watch，在 CI 才自动 run——脚本里别赌
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "vitest@3.2.4"
snapshot: "2026-12-01"
evidence:
  - ref: vitest-docs
    loc: "Vitest 文档 / CLI > vitest"
    relation: quote
    note: 行为取决于环境，所以脚本要写死
    clause: "vitest (CLI)"
    url: "https://vitest.dev/guide/cli.html"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

CI 与脚本里写 `vitest run`；裸 `vitest` 留给本地交互。

## 为什么

文档对裸 `vitest` 的描述是：在当前目录启动；在开发环境进 watch 模式，在 CI（或非交互终端）自动进 run 模式。也就是说同一个命令的行为取决于环境——脚本里一旦遇到判定为非 CI 的终端，进程就挂在那儿等输入。

## 体征

CI 的测试步骤卡住不结束、直到超时；或者本地 `npm test` 跑完不退出，要按 Ctrl+C；`--watch=false` 这类参数被当成绕法四处补。

## 修复

`package.json` 里分开写：`"test": "vitest run"`（脚本/CI）、`"test:watch": "vitest"`（本地）。CI 里始终调用 `npm test` 这类固定脚本，不要直接写裸命令。

## 正例反例

正例：`"test": "vitest run"`，CI 跑 `npm test` 一次退出。
反例：CI 配置里写 `vitest`，靠环境变量让它别 watch。

## 证据与边界

> "Start Vitest in the current directory. Will enter the watch mode in development environment and run mode in CI (or non-interactive terminal) automatically." —— vitest (CLI)

边界：这条判的是「脚本里有没有写死 run」，不是本地体验——本地想 watch 是对的，别改 `test` 脚本本身。`vitest run <file>` 还支持只跑单个文件，调试时用。
