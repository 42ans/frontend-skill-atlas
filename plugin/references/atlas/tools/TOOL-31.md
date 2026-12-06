---
id: TOOL-31
type: rule
stance: constraint
severity: P2
title: CI 用 `--frozen-lockfile`
summary: CI 里它默认就开；本地要显式加，别让锁文件被静默改写
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "pnpm@10"
snapshot: "2026-12-01"
evidence:
  - ref: pnpm-docs
    loc: "pnpm 文档 / pnpm install > --frozen-lockfile"
    relation: quote
    note: 文档说 CI 环境下默认 true
    clause: "pnpm install --frozen-lockfile"
    url: "https://pnpm.io/cli/install"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

装依赖时用 `--frozen-lockfile`：lockfile 与 `package.json` 不一致就报错，而不是悄悄改掉 lockfile。

## 为什么

文档写明这个设置在 CI 环境里默认是 `true`。它的作用是「不许改 lockfile」——版本以锁文件为准；要装的东西没写进锁文件，就直接失败。少了它，本地或脚本里 `pnpm install` 会顺手把 lockfile 更新成当前解析结果，把「依赖漂移」伪装成一次成功安装。

## 体征

提交里有莫名其妙的 lockfile 变动（没人改 `package.json`）；CI 与本地 `pnpm install` 装出的版本不同；`pnpm-lock.yaml` 的 conflict 用「重新生成」解决，而不是合并。

## 修复

CI 与部署脚本里用 `pnpm install --frozen-lockfile`；本地只在真的要改依赖时才跑普通 `pnpm install`，改完把 lockfile 一起提交。

## 正例反例

正例：CI 步骤 `pnpm install --frozen-lockfile`，lockfile 陈旧直接红。
反例：CI 里 `pnpm install` 后 `git commit` lockfile——版本随时漂。

## 证据与边界

> "This setting is `true` by default in [CI environments]." —— pnpm install > --frozen-lockfile

边界：「CI 环境」是 pnpm 自己判定的（常见环境变量），自建的执行器、容器里手跑的脚本未必被认作 CI——所以显式写比依赖默认更稳。这条判的是「宁可红也不许改锁文件」，不是「lockfile 永远不许变」。
