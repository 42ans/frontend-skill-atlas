---
id: TOOL-66
type: tell
stance: suggestion
title: 开 `verbatimModuleSyntax` 后，类型导入必须写 `type` 修饰符
summary: 带 type 的被整个丢掉，不带的一律留在产物里
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "TypeScript@5"
snapshot: "2026-12-02"
evidence:
  - ref: typescript-docs
    loc: "TypeScript 文档 / tsconfig / verbatimModuleSyntax"
    relation: quote
    note: 开关下的两条规则：不带 type 的留着，带 type 的整个丢掉
    clause: "verbatimModuleSyntax"
    url: "https://www.typescriptlang.org/tsconfig/verbatimModuleSyntax"
  - ref: typescript-docs
    loc: "TypeScript 文档 / tsconfig / verbatimModuleSyntax"
    relation: quote
    note: 模块系统对不上时不再偷偷改写，直接报错
    clause: "verbatimModuleSyntax"
    url: "https://www.typescriptlang.org/tsconfig/verbatimModuleSyntax"
  - ref: typescript-docs
    loc: "TypeScript 文档 / tsconfig / verbatimModuleSyntax"
    relation: quote
    note: 默认行为是导入消除：只在类型位置用到的导入会被删掉
    clause: "verbatimModuleSyntax"
    url: "https://www.typescriptlang.org/tsconfig/verbatimModuleSyntax"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

开 `verbatimModuleSyntax` 后规则变简单：带 `type` 修饰符的导入/导出被整个丢掉，不带的一律原样留在产物里——所以只引类型时写 `import type`，别指望编译器替你判断。

## 为什么

默认情况下 TypeScript 会做「导入消除」：一个导入只在类型位置用到，就被整句删掉，产物里不留 `import`。这个行为省事，但边界模糊——删还是留，取决于编译器对「这个绑定是不是值」的判断，跨文件时更难说清。`verbatimModuleSyntax` 把判断权交回源码：你写什么就留什么。开了它以后，忘了写 `type` 的类型导入会原样留在产物里，运行时去找一个不存在的导出；反过来，模块系统对不上时它不会偷偷把 ES 导入改写成 `require`，而是直接报错。

## 体征

开了开关后构建报「X is not exported」或运行时读不到导出，而该符号其实只是个类型；或者 `tsc` 报错说某个 ES 导入在 CommonJS 输出里没法用——这类错在开关关着时会被静默改写掩盖。

## 修复

开 `"verbatimModuleSyntax": true`，把只用于类型的导入改成 `import type { X } from './x'`；同一句里混着值和类型时写 `import { value, type X } from './x'`。产物要是 CommonJS，就用 `import foo = require('foo')` 那套写法，或者干脆不开这个开关。一次开不全仓时按目录用多份 tsconfig 分批开（`extends` 共享、`include` 分范围），别半开半关。

## 正例反例

正例：`import type { User } from './types'` 与 `import { getUser, type User } from './api'`，产物里只剩后者。
反例：`import { User } from './types'`（`User` 是 interface），开关开着，产物里留着这条 import，运行时读不到导出。

## 证据与边界

> "The rules are much simpler - any imports or exports without a `type` modifier are left around. Anything that uses the `type` modifier is dropped entirely." —— TypeScript 文档 / tsconfig / verbatimModuleSyntax
> "Under this flag, ECMAScript `import`s and `export`s won't be rewritten to `require` calls when your settings or file extension implied a different module system. Instead, you'll get an error." —— TypeScript 文档 / tsconfig / verbatimModuleSyntax
> "TypeScript detects that you're only using an import for types and drops the import entirely." —— TypeScript 文档 / tsconfig / verbatimModuleSyntax

边界：这个开关是 TypeScript 5.0 引入的，文档同一页说它取代 `--importsNotUsedAsValues` 与 `--preserveValueImports` 两个旧开关；三个开关不要混配。它也不等于「更严格的类型检查」，只管导入导出的保留与丢弃。反例里的运行时错误是规则推出来的，文档原句讲的是「不带 type 的一律留着」，没有逐字描述这个报错。
