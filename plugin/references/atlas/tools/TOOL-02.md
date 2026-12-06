---
id: TOOL-02
type: rule
stance: constraint
severity: P2
title: Vue 3 用 `npm create vue@latest` 起项目
summary: 官方脚手架会依次问 TypeScript、路由、测试等选项，别手搭
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "vue@3"
snapshot: "2026-12-01"
evidence:
  - ref: vue-3-docs
    loc: "Vue 文档 / Creating a Vue Application > Creating a Vue Application"
    relation: quote
    note: 文档给的第一条命令就是 create-vue
    clause: "Creating a Vue Application"
    url: "https://vuejs.org/guide/quick-start.html#creating-a-vue-application"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

新建 Vue 3 项目用官方的 `npm create vue@latest`，跟着它的提问选特性，而不是先手写 `package.json` 再一个个装依赖。

## 为什么

文档的「Creating a Vue Application」把这条命令放在第一步，并说明接下来会被依次询问 TypeScript、测试支持这类可选特性。也就是说，脚手架的默认产物就是官方推荐的工程形状：哪些能力进项目，由这些提问决定，而不是事后凭记忆补。

## 体征

从一张空目录开始手写 `package.json`、手动装 `vue` 与打包器、手配 `.vue` 的编译；或者用了 Vue 2 时代的脚手架命令去起一个 Vue 3 项目。两种情况都会缺文档里默认给出的那几样（构建配置、类型配置、单元测试的接线）。

## 修复

删掉手搭的一半，用 `npm create vue@latest` 在空目录重起，按提问勾选需要的特性；已有的业务代码再往 `src/` 里搬。

## 正例反例

正例：空目录里跑 `npm create vue@latest`，对提示依次回答，生成的工程直接 `npm install && npm run dev` 能跑。
反例：手写 `package.json` 只写 `vue` 一个依赖，再回头补构建与类型配置。

## 证据与边界

> "$ npm create vue@latest" —— Creating a Vue Application

边界：脚手架问的是「要不要这些可选特性」，没问的那部分（目录怎么分、状态怎么管）文档不在这一步给答案，别把脚手架当成架构建议。版本按 Vue 3.x；Vue 2 已停止维护，不在本条的适用范围。
