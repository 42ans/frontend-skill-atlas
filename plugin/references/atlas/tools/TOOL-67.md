---
id: TOOL-67
type: tell
stance: suggestion
title: ESLint 的配置是项目根的 `eslint.config.js`，导出配置对象数组
summary: 一份数组，不是过去那种单个带 extends 的对象
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "ESLint@9.39.5"
snapshot: "2026-12-02"
evidence:
  - ref: eslint-docs
    loc: "ESLint 文档 / Configure / Configuration File Resolution"
    relation: quote
    note: 起点是当前工作目录里的 eslint.config.js
    clause: "Configuration File Resolution"
    url: "https://eslint.org/docs/latest/use/configure/configuration-files"
  - ref: eslint-docs
    loc: "ESLint 文档 / Configure / Configuration File"
    relation: quote
    note: 位置在项目根，导出的是配置对象组成的数组
    clause: "Configuration File"
    url: "https://eslint.org/docs/latest/use/configure/configuration-files"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

ESLint 的配置是一份放在项目根的 `eslint.config.js`，导出一个配置对象组成的数组；每个数组元素管一片文件（`files`）、一组规则（`rules`）或一批插件（`plugins`）。

## 为什么

文档把这条写成了格式要求，不是风格建议：配置要放项目根，导出的是数组。数组的好处是顺序即优先级——后面的元素覆盖前面的，要「先给全仓一套、再给测试文件放宽」就多写一个元素，不用拼 `extends` 的继承链。这也是为什么旧写法（导出一个带 `extends`/`rules` 的对象）拿过来会报错：形状不对，不是内容不对。

## 体征

根目录是 `eslint.config.js`，但内容是 `module.exports = { rules: {...} }`（单个对象）；或者写成 `export default { rules: {...} }`，ESLint 报配置不是数组。另一种体征是配置看起来生效了一半——前面的对象把规则关了，后面的对象没再开，因为顺序反了。

## 修复

写 `export default [ { files: ['**/*.{js,ts}'], rules: {…} }, { ignores: ['dist/'] } ]`：每个对象一段职责，顺序从通用到具体。文件名从 `eslint.config.js` 起按 `.mjs` → `.cjs` 依次尝试，都没有就往上一级目录找——所以在子目录里跑命令时，生效的可能是父级那份。

## 正例反例

正例：`export default [js.configs.recommended, { rules: { 'no-console': 'warn' } }]`，两段按顺序叠加。
反例：`module.exports = { extends: ['eslint:recommended'], rules: {} }`，v9 下直接报格式错。

## 证据与边界

> "When ESLint is run on the command line, it first checks the current working directory for `eslint.config.js`." —— ESLint 文档 / Configure / Configuration File Resolution
> "It should be placed in the root directory of your project and export an array of [configuration objects](#configuration-objects)." —— ESLint 文档 / Configure / Configuration File

边界：引文里的方括号是上游 Markdown 的链接写法，原文如此。数组形状是 flat config 的写法，v9 之前那套（`.eslintrc.*`）默认不加载但仍可显式开启（见 `TOOL-68`）；本条只说「当前格式长什么样」，不说旧格式已消失。配置对象里各键的完整语义（`files` 之外的 `languageOptions`、`linterOptions` 等）不在本条范围内。
