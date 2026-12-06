---
id: TOOL-32
type: rule
stance: constraint
severity: P2
title: 用到的包必须写进依赖
summary: pnpm 的布局只让声明的包可访问，兜底不是契约
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "pnpm@10"
snapshot: "2026-12-01"
evidence:
  - ref: pnpm-docs
    loc: "pnpm 文档 / Symlinked node_modules structure"
    relation: quote
    note: 文档把这个特性说成布局带来的「一大好处」
    clause: "Symlinked node_modules structure"
    url: "https://pnpm.io/symlinked-node-modules-structure"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

源码里 import 的每个包都要写进这个包的 `package.json` 依赖里；不要靠「装的时候碰巧也装上了」来用。

## 为什么

文档在讲 node_modules 的符号链接结构时，把「只有真正在 dependencies 里的包才可访问」说成这套布局的一大好处，并拿 npm 的扁平结构作对比——扁平结构里所有被提升的包都能被访问，于是「少声明一个依赖」长期不被发现。pnpm 的严格隔离让这种事当场暴露，代价是：你必须在声明处写全。

## 体征

删掉 `node_modules` 重装后报 `Cannot find module`；本地（装过一堆东西）能跑、干净 CI 装不上；某个包只出现在 `pnpm-lock.yaml` 的传递依赖里，却在源码里被直接 import。

## 修复

把直接 import 的包显式加进来：`pnpm add <pkg>`。不要为了「先跑起来」去关掉严格设置或手工改 node_modules。

## 正例反例

正例：源码 `import dayjs`，`package.json` 的 dependencies 里有 `dayjs`。
反例：`import dayjs`，但 `dayjs` 只是某个日期选择器的依赖。

## 证据与边界

> "A great bonus of this layout is that only packages that are really in the dependencies are accessible." —— Symlinked node_modules structure

边界：文档同页也承认生态里大量包引用了未声明的依赖，所以 pnpm 默认会把依赖提升到 `node_modules/.pnpm/node_modules` 兜底——兜底能让你碰巧跑通，但它不是契约：关掉 hoist、或用 `--prod` 安装，就会现原形。这条判的是「声明全不全」，不是「有没有用到传递依赖」。
