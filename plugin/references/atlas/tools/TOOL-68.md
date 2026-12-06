---
id: TOOL-68
type: tell
stance: suggestion
title: 旧 `.eslintrc` 在 v9 默认不加载，不是「已删除」
summary: flat config 是默认格式，旧格式要显式开启才读
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "ESLint@9.39.5"
snapshot: "2026-12-02"
evidence:
  - ref: eslint-docs
    loc: "ESLint 文档 / Configure / Migration Guide"
    relation: quote
    note: v9.0.0 起 flat config 是默认格式
    clause: "Start Using Flat Config Files"
    url: "https://eslint.org/docs/latest/use/configure/migration-guide"
  - ref: eslint-docs
    loc: "ESLint 文档 / Configure / Configuration Files（deprecated）页首"
    relation: quote
    note: 旧系统只是弃用并非移除，可用环境变量显式开启
    clause: "Configuration Files (deprecated)"
    url: "https://eslint.org/docs/latest/use/configure/configuration-files-deprecated"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

v9 起 flat config（`eslint.config.js`）是默认格式，`.eslintrc.*` 那套默认不加载；要临时用回旧格式，得显式把 `ESLINT_USE_FLAT_CONFIG` 设成 `false`。所以「配置写了却没生效」要先查格式切换，而不是先怀疑插件。

## 为什么

升级到 v9 后最常见的现象是规则整批失灵：`.eslintrc` 还在、内容也没错，但 ESLint 根本不读它。原因不是文件被删了——官方 v9 文档仍保留整页说明，只是把旧系统标成弃用、默认关闭。知道这一点，排查顺序就反过来了：先确认当前跑的是哪套配置格式，再谈规则本身。

## 体征

仓库根有 `.eslintrc.json` / `.eslintrc.js`，没有 `eslint.config.js`；`npx eslint .` 不报错也不报任何问题（因为它用默认配置在跑）；`eslint --print-config <file>` 出来的规则与 `.eslintrc` 里写的对不上。另一种体征是 CI 里固定了旧版 ESLint，本地却装了 v9，两边行为不一致。

## 修复

选一条路走：往上迁——把 `.eslintrc` 的 `extends`/`rules` 拆成 `eslint.config.js` 数组里的对象；或者暂时回退——设环境变量 `ESLINT_USE_FLAT_CONFIG` 为 `false`，让它继续读旧文件，同时把 ESLint 版本钉住。迁移期的混合写法（平配置里再 `extends` 旧配置）需要兼容层，不在 v9 默认能力里。

## 正例反例

正例：根目录只有 `eslint.config.js`，`npx eslint --print-config src/index.ts` 能看到刚写的规则。
反例：根目录只有 `.eslintrc.json`，`npx eslint .` 一声不吭地通过——不是代码干净，是配置没被读。

## 证据与边界

> "The flat config file format has been the default configuration file format since ESLint v9.0.0." —— ESLint 文档 / Configure / Migration Guide
> "This config system is deprecated and not enabled by default. To opt-in, set the `ESLINT_USE_FLAT_CONFIG` environment variable to `false`." —— ESLint 文档 / Configure / Configuration Files（deprecated）页首

边界：旧格式是「弃用 + 默认关闭」，不是移除——写成本条断言之外的「v9 删掉了 `.eslintrc`」会与官方文档冲突，别这么对外说。`ESLINT_USE_FLAT_CONFIG` 是过渡开关，没有承诺长期保留，靠它留着旧配置的仓要盯住大版本变更。本条只管配置格式这件事，规则集本身的取舍不在范围内。
