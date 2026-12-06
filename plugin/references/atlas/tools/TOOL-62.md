---
id: TOOL-62
type: tell
stance: suggestion
title: 工作区成员要在 `pnpm-workspace.yaml` 的 `packages` 里声明
summary: 光有文件不够，不写 `packages` 工作区只剩根包
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "pnpm@10"
snapshot: "2026-12-02"
evidence:
  - ref: pnpm-docs
    loc: "pnpm 文档 / Workspace / 引言"
    relation: quote
    note: 文档把这份文件定义成工作区的根，位置在仓根
    clause: "Workspace"
    url: "https://pnpm.io/workspaces"
  - ref: pnpm-docs
    loc: "pnpm 文档 / pnpm-workspace.yaml / 引言"
    relation: quote
    note: 同一段给出缺省后果：不写 packages 就只有根包
    clause: "pnpm-workspace.yaml"
    url: "https://pnpm.io/pnpm-workspace_yaml"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

多包仓库的根目录要有 `pnpm-workspace.yaml`，并在里面用 `packages` 列出成员目录的 glob；只放文件不写 `packages`，工作区里就只剩根包。

## 为什么

文档把 `pnpm-workspace.yaml` 定义成工作区的根：哪些目录进得来、哪些被排除，都由这份文件决定。`packages` 缺省时的后果文档写得很直接——只有根包算成员。这能解释一类常见困惑：文件明明建了，子包也能用 `--dir` 单独跑，但 `pnpm --filter` 一个都选不中、`-r` 跑不到子包、`node_modules` 里也没有指向子包的软链——因为子包根本不在工作区图里。`catalog` / `catalogs` 也定义在这个文件里（见 `TOOL-47`），所以**文件存在**并不等于**成员声明也写了**。

## 体征

根目录有 `pnpm-workspace.yaml`，打开却只有 `catalog:` 或 `onlyBuiltDependencies:` 这类键；`pnpm ls -r --depth -1` 只列出根包一行；`pnpm --filter web build` 回一句 No projects matched the filters；每个子包目录里各躺着一份自己的 `node_modules`，没有被提升上来的共享依赖。

## 修复

给 `pnpm-workspace.yaml` 补 `packages:` 段，用 glob 列成员目录（`apps/*`、`packages/*` 这类），要排除的写否定 glob（`!**/test/**`）。根包不用写进去——文档说根包总是包含在内。改完跑一次 `pnpm install` 让软链与锁文件重算，再用 `pnpm ls -r --depth -1` 数与预期是否一致。

## 正例反例

正例：`packages:` 下写 `- 'apps/*'` 与 `- 'packages/*'`，`pnpm -r build` 能跑遍所有子包。
反例：`pnpm-workspace.yaml` 里只有 `catalog:`，`pnpm -r build` 只跑了根包，子包的构建脚本从来没被触发过。

## 证据与边界

> "A workspace must have a [`pnpm-workspace.yaml`] file in its root." —— pnpm 文档 / Workspace / 引言
> "If the `packages` field is omitted, only the root package is included in the workspace." —— pnpm 文档 / pnpm-workspace.yaml / 引言

边界：第一句引文里的方括号与反引号是上游 Markdown 的链接写法，原文如此。这条判不了机器——单包仓也可能建这个文件，只为用它的 `onlyBuiltDependencies` 放行构建脚本，文档没禁止这种用法；所以看到「文件在、没 `packages`」要先问这个仓是不是真要装多包，不能直接判错。`packages` 管成员，`catalog` 管版本，两者互不影响（见 `TOOL-47`）。
