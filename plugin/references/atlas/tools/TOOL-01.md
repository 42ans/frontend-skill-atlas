---
id: TOOL-01
type: rule
stance: constraint
severity: P2
title: Vite 脚手架用 `--` 转发模板参数
summary: npm 7+ 少了第二个双横线，模板参数会被 npm 吃掉
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "vite@7.1.0"
snapshot: "2026-12-01"
evidence:
  - ref: vite-docs
    loc: "Vite 文档 / Scaffolding Your First Vite Project > Using create vite with command line options"
    relation: quote
    note: 文档给的完整形式就是带 `--` 再带 `--template`
    clause: "Scaffolding Your First Vite Project > Using create vite with command line options"
    url: "https://vite.dev/guide/#scaffolding-your-first-vite-project"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

用 `npm create vite@latest <项目名> -- --template <模板>` 起项目：模板参数前要写第二个双横线 `--`。

## 为什么

create-vite 的文档在「Using create vite with command line options」里写明：npm 7+ 需要额外那个双横线，并直接给出 `npm create vite@latest my-vue-app -- --template vue` 这一行。`--` 是 npm 的参数转发分隔符，作用是把后面的参数原样交给被执行的包，而不是 npm 自己解释。

## 体征

命令写成 `npm create vite@latest my-app --template react`，只带一个双横线；随后要么进了交互式提问，要么报「未知参数」，模板没被采纳。Yarn / pnpm / bun 下照抄了 npm 的写法，多出来的 `--` 反而被当成项目名的一部分。

## 修复

npm 下补一个双横线：`npm create vite@latest my-app -- --template vue`。换包管理器就按文档里那张分组命令表改：`yarn create vite my-app --template vue`、`pnpm create vite my-app --template vue`。

## 正例反例

正例：`npm create vite@latest shop -- --template react-ts`，一次生成、不再交互。
反例：`npm create vite@latest shop --template react-ts`，`--template` 被 npm 当成自己的未知选项。

## 证据与边界

> "$ npm create vite@latest my-vue-app -- --template vue" —— Scaffolding Your First Vite Project > Using create vite with command line options

边界：这条只管「用 npm 跑 create-vite 时的参数转发」。不同包管理器的写法在文档里是分开列的，不能互相照抄；`--no-interactive` 与模板参数是两件事，别用一个替代另一个。
