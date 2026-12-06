---
id: TOOL-69
type: tell
stance: suggestion
title: `ignores` 单独成一个配置对象，才是全局忽略
summary: 带 rules 的对象里写 ignores 只是那一段的排除
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "ESLint@9.39.5"
snapshot: "2026-12-02"
evidence:
  - ref: eslint-docs
    loc: "ESLint 文档 / Configure / Globally ignoring files with ignores"
    relation: quote
    note: 除 name 外不带别的键时，ignores 才升级成全局忽略
    clause: "Globally ignoring files with `ignores`"
    url: "https://eslint.org/docs/latest/use/configure/configuration-files"
  - ref: eslint-docs
    loc: "ESLint 文档 / Configure / Ignoring Code"
    relation: quote
    note: 只有全局忽略能匹配目录
    clause: "Unignoring Files and Directories"
    url: "https://eslint.org/docs/latest/use/configure/ignore"
  - ref: eslint-docs
    loc: "ESLint 文档 / Configure / Ignoring Code / 引言"
    relation: quote
    note: 新版给了专门做整目录排除的辅助函数
    clause: "Ignoring Code"
    url: "https://eslint.org/docs/latest/use/configure/ignore"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

要整目录排除（`dist`、`coverage` 这类），`ignores` 必须单独写成一个配置对象、除了 `name` 不带别的键——这时它才是全局忽略，对所有配置对象生效；写在带 `rules` 的对象里，它只是那一段的排除。

## 为什么

flat config 里 `ignores` 有两副面孔，形状决定语义：一个对象里只有 `ignores`（顶多多一个 `name`），它就被当成「全局忽略」，对整份配置生效；和别的键写在一起，它只对这一条配置生效。差别具体到能不能匹配目录——文档说明只有全局忽略的 pattern 能匹配目录。所以拿非全局的 `ignores` 去排除一个目录，写对了语法也不生效，这属于最容易白忙一场的那类坑。

## 体征

`export default [{ files: ['**/*.js'], rules: {…}, ignores: ['dist/'] }]`——`dist` 还是被 lint；或者两条配置各写一份 `ignores`，改了一条忘了另一条，同一目录在一处被排除、在另一处照样扫。另一种体征是目录排除写成 `'dist/'` 却配在非全局对象上，加不加末尾斜杠都不起作用。

## 修复

把整目录排除抽成数组里的一个独立对象 `{ ignores: ['dist/', 'coverage/'] }`，放在靠前的位置；只想对某类文件放宽规则时，那个 `ignores` 留在对应对象里，别指望它也全局生效。新版还提供了 `globalIgnores()` 辅助函数专门表达这件事，语义写在函数名上，读起来不会歧义。

## 正例反例

正例：`export default [{ ignores: ['dist/', 'coverage/'] }, { files: ['**/*.ts'], rules: {…} }]`。
反例：`export default [{ files: ['**/*.ts'], ignores: ['dist/'], rules: {…} }]`，`dist` 里的文件照样被扫。

## 证据与边界

> "When `ignores` is used without any other keys (besides `name`) in the configuration object, then the patterns act as global ignores. This means they apply to every configuration object (not only to the configuration object in which it is defined)." —— ESLint 文档 / Configure / Globally ignoring files with ignores
> "Note that only global `ignores` patterns can match directories." —— ESLint 文档 / Configure / Ignoring Code
> "This page explains how to use the `globalIgnores()` function to completely ignore files and directories." —— ESLint 文档 / Configure / Ignoring Code / 引言

边界：本条不涉及「哪些目录该排除」——那是项目自己的判断，文档只规定语法与语义。反例里「`dist` 照样被扫」是规则推出来的现象，文档没有逐字给这个例子。另外 `!` 取反在 flat config 里仍然可用，别把它跟全局/非全局的区分混为一谈（见 `TOOL-70`）。
