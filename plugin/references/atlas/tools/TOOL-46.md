---
id: TOOL-46
type: rule
stance: constraint
severity: P2
title: 按包跑脚本用 `--filter` 选包
summary: 选中的包才跑；多个 `--filter` 叠起来是并集
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "pnpm@10"
snapshot: "2026-12-01"
evidence:
  - ref: pnpm-docs
    loc: "pnpm 文档 / Filtering"
    relation: quote
    note: 这一页给 filter 的用途定义
    clause: "Filtering"
    url: "https://pnpm.io/filtering"
  - ref: pnpm-docs
    loc: "pnpm 文档 / Filtering / Multiplicity"
    relation: quote
    note: 多个选择器怎么合并
    clause: "Multiplicity"
    url: "https://pnpm.io/filtering#multiplicity"
  - ref: pnpm-docs
    loc: "pnpm 文档 / Filtering / --fail-if-no-match"
    relation: quote
    note: 一个包都没选中时不静默成功
    clause: "--fail-if-no-match"
    url: "https://pnpm.io/filtering#--fail-if-no-match"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

在工作区里只给一部分包跑脚本时，用 `pnpm --filter <选择器> <命令>` 把命令限定在选中的包上，而不是挨个 `cd` 进目录再跑。

## 为什么

文档给这一页定的用途就是「把命令限制到包的子集」。多个 `--filter` 叠加时是并集：每个至少命中一个选择器的包都会被选中，所以一条命令能同时覆盖应用与库两批。选包可以按包名、按目录、或按「自某次提交起改动过」来选，跟你在哪个目录无关；`cd` 进去跑恰好把这层筛选能力丢掉了——「哪些包要跑」变成脚本里的一串路径。

## 体征

CI 脚本里一长串 `cd packages/ui && pnpm build && cd ../../apps/web && pnpm build`；新增一个包就忘加一段；想「跑所有应用」只能手写一遍目录列表，漏掉的包没人发现。

## 修复

换成一个选择器：`pnpm --filter "./apps/**" build`，或按包名 `pnpm --filter "@acme/*" test`；要把依赖一起带上，在选择器后缀 `...`（如 `pnpm --filter "@acme/ui..." test`）。担心名字拼错、一个包都没选中却被当成成功时，加 `--fail-if-no-match`，或在工作区设置里开 `failIfNoMatch`，让零命中直接非零退出。

## 正例反例

正例：`pnpm --filter "./apps/*" build`——一条命令覆盖所有应用。
反例：`cd apps/web && pnpm build`，之后 `cd ../admin && pnpm build`，多一个应用就多一行。

## 证据与边界

> "Filtering allows you to restrict commands to specific subsets of packages." —— pnpm 文档 / Filtering
> "When packages are filtered, every package is taken that matches at least one of the selectors." —— pnpm 文档 / Filtering / Multiplicity
> "Use this flag if you want the CLI to fail if no packages have matched the filters." —— pnpm 文档 / Filtering / --fail-if-no-match

边界：这条只管「按选择器选包」。整仓递归执行的开关不在这页的引文里，本条不对它下判断。同一页还有两个别的口径：`--filter-prod` 在选依赖项目时略过 devDependencies，`--test-pattern` 让你在改动只碰测试文件时不带上被依赖包——用不用取决于流水线怎么分；选择器语法（`...`、`[origin/master]`、排除用的 `!`）以该页为准。
