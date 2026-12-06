---
id: TOOL-63
type: tell
stance: suggestion
title: 经打包器产出的前端项目把 `moduleResolution` 设成 `"bundler"`
summary: 打包器解析要用 bundler 模式，相对导入不写扩展名
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "TypeScript@5"
snapshot: "2026-12-02"
evidence:
  - ref: typescript-docs
    loc: "TypeScript 文档 / tsconfig / moduleResolution"
    relation: quote
    note: 这一档就是给打包器用的
    clause: "moduleResolution"
    url: "https://www.typescriptlang.org/tsconfig/moduleResolution"
  - ref: typescript-docs
    loc: "TypeScript 文档 / tsconfig / moduleResolution"
    relation: quote
    note: 与 Node 那几档的差别：不强制相对导入写扩展名
    clause: "moduleResolution"
    url: "https://www.typescriptlang.org/tsconfig/moduleResolution"
  - ref: typescript-docs
    loc: "TypeScript 文档 / tsconfig / moduleResolution"
    relation: quote
    note: 旧名 node 那一档，文档自己说现代代码用不上
    clause: "moduleResolution"
    url: "https://www.typescriptlang.org/tsconfig/moduleResolution"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

前端应用由 Vite、Rollup、Webpack 这类打包器产出时，`moduleResolution` 设成 `"bundler"`：它按打包器的方式解析，相对导入不要求写扩展名。

## 为什么

`moduleResolution` 决定 TypeScript 按哪套算法把模块说明符落到文件上。文档给每档标了适用对象，`bundler` 那一档标的就是「给打包器用」，与 Node 的几档的差别落在扩展名上——`bundler` 从不要求相对导入写后缀。前端项目里相对导入写成 `./foo` 是常态，用 Node 那档会逼着全仓改成 `./foo.js`，而这个后缀在打包器里又不需要，两边对着干。

## 体征

`tsconfig.json` 里还是 `"moduleResolution": "node"`（文档里这一档已改名叫 `node10`）；相对导入被迫带 `.js` 后缀，或者装了带 `exports` 字段的包却解析不到子路径；编辑器里 import 报红而运行时正常，或反过来。

## 修复

把 `"moduleResolution"` 设成 `"bundler"`。同一份文档还点名了两档不要用：`node10`（旧名 `node`）在现代代码里大概用不上，`classic` 不该再用。注意解析只是「TypeScript 怎么找文件」，产物里的导入路径不由它改写——别名那类映射要另外配（见 `TOOL-64`）。

## 正例反例

正例：`"moduleResolution": "bundler"`，源码里写 `import { f } from './util'`，类型解析与打包结果一致。
反例：`"moduleResolution": "node"`，为了消红把全仓相对导入改成 `./util.js`，打包器照样能跑，但源码里多了一层只对 tsc 有意义的后缀。

## 证据与边界

> "`'bundler'` for use with bundlers." —— TypeScript 文档 / tsconfig / moduleResolution
> "but unlike the Node.js resolution modes, `bundler` never requires file extensions on relative paths in imports." —— TypeScript 文档 / tsconfig / moduleResolution
> "You probably won't need to use `node10` in modern code." —— TypeScript 文档 / tsconfig / moduleResolution

边界：同一条 bullet 后半句还说 `bundler` 与 `node16`/`nodenext` 一样支持 `package.json` 的导入映射，那句话里带引号，没法逐字收进引文，所以本条不断言这部分。文档也没规定 `moduleResolution` 该和哪个 `module` 值搭配，`tsc --showConfig` 能看最终生效的组合。这一页只有四条 bullet，更细的解析规则被外链到 handbook，本条只覆盖这四条。
