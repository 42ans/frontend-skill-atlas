---
id: TOOL-64
type: tell
stance: suggestion
title: `paths` 不改变 tsc 的输出，别名必须在打包器里成对配
summary: `paths` 只影响解析，运行时映射得由打包器提供
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "TypeScript@5"
snapshot: "2026-12-02"
evidence:
  - ref: typescript-docs
    loc: "TypeScript 文档 / tsconfig / paths"
    relation: quote
    note: 文档明说它不改写产物里的导入路径，只用来告知已有映射
    clause: "paths"
    url: "https://www.typescriptlang.org/tsconfig/paths"
  - ref: typescript-docs
    loc: "TypeScript 文档 / tsconfig / paths"
    relation: quote
    note: 相对基准：设了 baseUrl 就是它，否则是 tsconfig 自己所在目录
    clause: "paths"
    url: "https://www.typescriptlang.org/tsconfig/paths"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

`paths` 只告诉 TypeScript 怎么解析导入，不改变输出里的导入路径；所以别名要在打包器里也真的配上，`paths` 的作用是让编辑器和 `tsc` 认同同一套映射。

## 为什么

别名有两套解析器在用：`tsc` 用它做类型检查，打包器用它做实际打包。文档把 `paths` 的边界写得很清楚——它不影响 `tsc` 输出里的导入路径，所以它的用途只是「告知另一个工具已经映射过，运行或打包时由那个工具接手」。只配一边的后果就是两边各说各话：编辑器全绿，`vite build` 报找不到模块；或者打包器配了别名，`tsc` 全红。

## 体征

`tsconfig.json` 里有 `paths`，`vite.config.ts` / `webpack.config.js` 里没有对应的别名，构建时报 Failed to resolve import；反向也成立——打包器的 `resolve.alias` 配了，tsconfig 没配，编辑器里每个别名导入都是红的。另一种体征是两边都配了但前缀不一致（一个写 `@/`、一个写 `~/`），只有一半生效。

## 修复

把同一组前缀写两遍：`tsconfig.json` 的 `paths` 一份，打包器的别名一份，映射到同一个目录。相对基准要一致——`paths` 的基准是 `baseUrl`（设了的话），否则是 tsconfig 文件自己所在的目录；打包器的别名一般相对项目根，两者不在同一层时要把前缀换算过去。改完用 `tsc --noEmit` 和一次真实构建两头验。

## 正例反例

正例：`"paths": { "@/*": ["./src/*"] }` 与 `resolve.alias: { '@': '/src' }` 成对，`tsc --noEmit` 与 `build` 都不报。
反例：只有 `paths`，`build` 里 Failed to resolve import '@/utils'，而编辑器里一切正常。

## 证据与边界

> "Note that this feature does not change how import paths are emitted by `tsc`, so `paths` should only be used to inform TypeScript that another tool has this mapping and will use it at runtime or when bundling." —— TypeScript 文档 / tsconfig / paths
> "A series of entries which re-map imports to lookup locations relative to the [`baseUrl`](#baseUrl) if set, or to the tsconfig file itself otherwise." —— TypeScript 文档 / tsconfig / paths

边界：本条不涉及 `paths` 该不该用——文档只说它不能替代运行时映射，没说别名本身不好。`paths` 的写法细节（多个候选路径、尾部通配的位置）在这一页只有两个例子，更完整的说明在 handbook 的 moduleResolution 参考页，本条不覆盖。基准那一句里的方括号是上游 Markdown 的链接写法，原文如此；`baseUrl` 该不该设见 `TOOL-65`。
