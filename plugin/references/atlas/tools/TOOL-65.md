---
id: TOOL-65
type: tell
stance: suggestion
title: 为 `paths` 找基准不必设 `baseUrl`
summary: `baseUrl` 是给 AMD 的，paths 已不再需要它
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "TypeScript@5"
snapshot: "2026-12-02"
evidence:
  - ref: typescript-docs
    loc: "TypeScript 文档 / tsconfig / baseUrl"
    relation: quote
    note: 文档自己说这功能是给浏览器里的 AMD 加载器设计的，其它场景不推荐；4.1 起 paths 不再需要它
    clause: "baseUrl"
    url: "https://www.typescriptlang.org/tsconfig/baseUrl"
  - ref: typescript-docs
    loc: "TypeScript 文档 / tsconfig / baseUrl"
    relation: quote
    note: 这条解析的优先级高于 node_modules——设了它，裸导入会先按目录找
    clause: "baseUrl"
    url: "https://www.typescriptlang.org/tsconfig/baseUrl"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

给 `paths` 找基准不需要设 `baseUrl`：文档说它本来是配合浏览器里 AMD 模块加载器用的、其它场景不推荐；TypeScript 4.1 之后 `paths` 也不再需要它。
## 为什么

`baseUrl` 让裸导入（`import 'hello/world'`）按某个目录解析，而文档给的定性是「为浏览器里的 AMD 加载器设计，其它场景不推荐」。更关键的是优先级：这套解析排在 `node_modules` 查找之前，一旦设了，裸导入会先按目录去撞，撞不上才轮到依赖。给别名配基准的需求，4.1 之后已经不需要 `baseUrl` 来满足——不设时基准自动是 tsconfig 文件所在目录。

## 体征

`tsconfig.json` 里 `"baseUrl": "."` 或 `"./src"` 与 `paths` 一起出现，而项目里没有任何 AMD 加载器；`import 'utils'` 这类裸导入能解析到 `src/utils` 却解析不到同名 npm 包；`baseUrl` 写的是 `"./src"`，于是 `paths` 里又写了一层 `./src/*`，映射看着对、实际叠了一层。

## 修复

删掉 `baseUrl`，`paths` 照旧写（基准变成 tsconfig 所在目录）。删之前先确认没有裸导入依赖它——这类导入删了 `baseUrl` 会立刻解析不到，得改写成相对路径或别名。真要设的话，先回答「这里有没有 AMD」；没有就不设。

## 正例反例

正例：只写 `"paths": { "@/*": ["./src/*"] }`，不写 `baseUrl`，别名照样生效。
反例：`"baseUrl": "./src"` 加 `"paths": { "@/*": ["./src/*"] }`，实际映射成了 `./src/src/*`，导入全红。

## 证据与边界

> "This feature was designed for use in conjunction with AMD module loaders in the browser, and is not recommended in any other context. As of TypeScript 4.1, `baseUrl` is no longer required to be set when using [`paths`](#paths)." —— TypeScript 文档 / tsconfig / baseUrl
> "This resolution has higher priority than lookups from `node_modules`." —— TypeScript 文档 / tsconfig / baseUrl

边界：文档说的是「不推荐」，不是「禁止」——老项目为兼容 AMD 或者遗留的裸导入仍在用，这是合法情形，别一刀切删。反例里「叠了一层」的后果是路径语义推出来的，不是文档原句，删改前用 `tsc --showConfig` 与一次真实导入验一遍。
