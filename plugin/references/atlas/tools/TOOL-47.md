---
id: TOOL-47
type: tell
stance: suggestion
title: 多包共用的依赖版本写进 `catalog:`
summary: 版本只写一处：工作区的 catalog 定值，包里引用
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "pnpm@10"
snapshot: "2026-12-01"
evidence:
  - ref: pnpm-docs
    loc: "pnpm 文档 / Catalogs / Advantages"
    relation: quote
    note: 文档自己点出「同一依赖被很多包用」这个前提
    clause: "Advantages"
    url: "https://pnpm.io/catalogs#advantages"
  - ref: pnpm-docs
    loc: "pnpm 文档 / Catalogs / Advantages"
    relation: quote
    note: 同一节第一条好处：只留一个版本，catalog 让它好维护
    clause: "Advantages"
    url: "https://pnpm.io/catalogs#advantages"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

工作区里被多个包共用的依赖，把版本范围写在 `pnpm-workspace.yaml` 的 `catalog:` 下，各包 `package.json` 的依赖值写 `catalog:`；需要几代版本共存时，用带名字的 `catalog:react17` 那种写法。

## 为什么

文档把这个场景放在最前面：一个工作区里同一个依赖常被很多包用到。同一依赖只留一个版本通常是想要的，重复会在运行时冲突、打出来的包也更大；版本范围集中到 `catalog:` 之后，升级只改 `pnpm-workspace.yaml` 里那一行，`package.json` 不用动——文档列的第二条好处正是「不用一个一个改 package.json」，第三条是这些文件不再产生合并冲突。发布时 `catalog:` 会被替换成具体范围，消费者不受影响。

## 体征

三个子包分别写 `"react": "^18.2.0"`、`^18.3.1`，锁文件里同一个依赖躺着两个版本；升级时要在十几个 `package.json` 里 grep；改漏一个包，运行时两份 React 打架。

## 修复

在 `pnpm-workspace.yaml` 里加 `catalog:` 段，写下共用依赖的范围；各包把依赖值改成 `catalog:`。需要两代共存时用 `catalogs:` 下的命名 catalog，包里写 `catalog:react17`。只在一个包里用的依赖留在那个包的 `package.json` 里更直接——集中也要有边界。

## 正例反例

正例：`catalog:` 里写 `react: ^18.3.1`，所有子包写 `"react": "catalog:"`，升级改一行。
反例：三个包各写各的 `react` 范围，升级时漏掉一个，版本漂移很久没人发现。

## 证据与边界

> "In a workspace (i.e. monorepo or multi-package repo) it's common for the same dependency to be used by many packages." —— pnpm 文档 / Catalogs / Advantages
> "It's usually desirable to have only one version of a dependency in a workspace. Catalogs make this easier to maintain." —— pnpm 文档 / Catalogs / Advantages

边界：这是建议不是禁令——文档没有规定多大的仓才该上 catalog，一个包都没复用就没必要为它建条目。它能覆盖的字段是有限的：`dependencies`、`devDependencies`、`peerDependencies`、`optionalDependencies`，以及工作区里的 `overrides`；`scripts`、`engines` 这类不在范围内。`Settings` 一节还有 `catalogMode` 与 `cleanupUnusedCatalogs` 两个开关，本条引文没覆盖它们的默认值，别按本条去断言它们的行为。
