---
id: TOOL-07
type: rule
stance: constraint
severity: P1
title: 只有 `VITE_` 前缀的变量进客户端
summary: 没前缀读不到；加了前缀的密钥会被打进产物
domain: tools
scope: [web]
platform: web
detect: scanner
source_tier: guideline
framework: "vite@7.1.0"
snapshot: "2026-12-01"
evidence:
  - ref: vite-docs
    loc: "Vite 文档 / Env Variables"
    relation: quote
    note: 前缀就是防泄漏的闸门
    clause: "Env Variables and Modes > Env Variables"
    url: "https://vite.dev/guide/env-and-mode#env-variables"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

客户端代码里只能读到以 `VITE_` 为前缀的环境变量；其余变量留在构建进程里，不出现在打包产物中。

## 为什么

文档在「Env Variables」里给的理由是防泄漏：为免把环境变量意外漏到客户端，只有 `VITE_` 前缀的变量会被暴露给经过 Vite 处理的代码。前缀不是命名风格，是访问控制的开关——它的意义在于「默认不可见」。

## 体征

前端代码里读 `import.meta.env.API_KEY` 得到 `undefined`，却又是「配置没错」；或者反过来，把 `VITE_` 当成命名前缀给私钥加上，构建产物里能搜出密钥明文。两种症状同源：把前缀当风格，而不是当可见性开关。

## 修复

可公开的配置加前缀（`VITE_API_BASE`），在代码里读 `import.meta.env.VITE_API_BASE`；私钥、服务端令牌不加前缀，只在服务端使用，客户端不得读取。

## 正例反例

正例：`VITE_API_BASE=https://api.example.com`，前端读 `import.meta.env.VITE_API_BASE`。
反例：`VITE_STRIPE_SECRET=sk_live_…`，构建产物里带明文密钥。

## 证据与边界

> "To prevent accidentally leaking env variables to the client, only variables prefixed with `VITE_` are exposed to your Vite-processed code." —— Env Variables

边界：前缀决定「会不会被打进客户端」，不决定「该不该放在客户端」——加不加密钥是另一件事，前缀只保证「没加就进不去」。服务端渲染与边缘函数里读环境变量不受此限，那里拿的是进程环境，不是 `import.meta.env`。
