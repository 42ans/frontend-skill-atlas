---
id: TOOL-70
type: tell
stance: suggestion
title: `files`/`ignores` 用 minimatch，相对配置文件所在目录求值
summary: 相对基准是配置文件，不是当前目录；取反仍写 `!`
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "ESLint@9.39.5"
snapshot: "2026-12-02"
evidence:
  - ref: eslint-docs
    loc: "ESLint 文档 / Configure / Specifying files and ignores"
    relation: quote
    note: 语法是 minimatch，基准是配置文件所在目录
    clause: "Specifying `files` and `ignores`"
    url: "https://eslint.org/docs/latest/use/configure/configuration-files"
  - ref: eslint-docs
    loc: "ESLint 文档 / Configure / Specifying files and ignores"
    relation: quote
    note: 取反仍然用 ! 前缀，v9 没有取消它
    clause: "Specifying `files` and `ignores`"
    url: "https://eslint.org/docs/latest/use/configure/configuration-files"
  - ref: eslint-docs
    loc: "ESLint 文档 / Configure / Specifying files and ignores"
    relation: quote
    note: 用 --config 指定别的配置文件时，基准改成当前工作目录
    clause: "Specifying `files` and `ignores`"
    url: "https://eslint.org/docs/latest/use/configure/configuration-files"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

`files` 与 `ignores` 里的 pattern 用 minimatch 语法，并且按 `eslint.config.js` 所在目录求值；取反仍然写 `!` 前缀。

## 为什么

两件事一起决定 pattern 写对没写对：语法是哪一种、相对谁算。文档给的答案分别是 minimatch 与「配置文件所在目录」——不是你现在跑命令的目录。所以在子目录里执行 `npx eslint .` 时，`files: ['src/**/*.ts']` 指的仍是配置文件旁边那个 `src`，不是子目录下的。取反这一条值得单说：v9 换了配置格式，但 minimatch 的否定模式没被取消，`!**/test/**` 照样能写。把这两件事记清，就能避开「照旧文档改写了一遍，pattern 全都指错地方」这类浪费。

## 体征

pattern 写成 `['./src/**/*.ts']` 或 `['src/*.ts']` 却怎么都不匹配（少了 glob 深度或多了 `./`）；在 `packages/web` 下跑命令，规则套到了仓根的文件上；或者为了排除一类文件写了两条互相打架的 pattern，其中一条用了 `!`、另一条用 `ignores` 数组，语义混着来。

## 修复

pattern 从配置文件所在目录起算，写纯相对 glob（`**/*.tsx`、`src/**/*.ts`）；要排除的用 `!` 前缀写进 `ignores`，别在 `files` 里用否定。核对方式：`npx eslint --print-config <目标文件>` 看最终匹配到的配置，比盯 pattern 猜快。用 `--config` 指定了别的配置文件时，记得基准会换成当前工作目录。

## 正例反例

正例：`files: ['**/*.tsx']` 与 `ignores: ['!**/components/**']` 配合，只让组件目录落进来。
反例：在子目录里跑命令、pattern 写 `src/**/*.ts`，规则一条没套上，还以为是 ESLint 坏了。

## 证据与边界

> "Patterns specified in `files` and `ignores` use [`minimatch`](https://www.npmjs.com/package/minimatch) syntax and are evaluated relative to the location of the `eslint.config.js` file." —— ESLint 文档 / Configure / Specifying files and ignores
> "You can also use negation patterns in `ignores` to exclude files from the ignore patterns, such as:" —— ESLint 文档 / Configure / Specifying files and ignores
> "If using an alternate config file via the `--config` command line option, then all patterns are evaluated relative to the current working directory." —— ESLint 文档 / Configure / Specifying files and ignores

边界：同一节后半段还说，对象里带 `basePath` 时 pattern 改成相对那个子目录——本条引文只覆盖默认情形，用了 `basePath` 要以那段为准。minimatch 的细节（extglob、`{a,b}` 展开）不在 ESLint 文档范围内，别按本条去断言它们的行为。「取反仍可用」这一条是纠偏：曾有过「v9 不能取反」的说法，与文档原文相反。
