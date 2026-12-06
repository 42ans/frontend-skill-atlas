---
id: TOOL-17
type: rule
stance: constraint
severity: P1
title: Next.js 只有 `NEXT_PUBLIC_` 进浏览器
summary: 其余变量只在服务端可读；给密钥加这个前缀等于公开
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "next@15.5.0"
snapshot: "2026-12-01"
evidence:
  - ref: next-js-docs
    loc: "Next.js 文档 / Environment Variables > Runtime Environment Variables"
    relation: quote
    note: 默认只在服务端，前缀是唯一出口
    clause: "Runtime Environment Variables"
    url: "https://nextjs.org/docs/app/guides/environment-variables"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

在 Next.js 里，只有 `NEXT_PUBLIC_` 前缀的环境变量能被浏览器读到，其余变量只在服务端可用。

## 为什么

文档在「Runtime Environment Variables」里先给默认值：环境变量默认只在服务端可用；要让某个变量暴露给浏览器，必须加 `NEXT_PUBLIC_` 前缀。前缀是出口，不是命名习惯——加了就等于把它写进前端产物，谁都能看。

## 体征

浏览器代码里读 `process.env.API_KEY` 得到 `undefined`，而服务端同一行却正常；或者反过来，`NEXT_PUBLIC_STRIPE_SECRET` 这类带密钥名字也带公开前缀的变量出现在客户端包里。

## 修复

只在浏览器用的配置加 `NEXT_PUBLIC_`；密钥、服务端令牌不加前缀，只在 Server Component、route handler 或 server action 里读。

## 正例反例

正例：`NEXT_PUBLIC_SITE_URL=https://…` 给浏览器用；`DATABASE_URL` 不加前缀，只在服务端读。
反例：`NEXT_PUBLIC_SUPABASE_SERVICE_ROLE` 打进客户端。

## 证据与边界

> "**By default, environment variables are only available on the server**. To expose an environment variable to the browser, it must be prefixed with `NEXT_PUBLIC_`." —— Runtime Environment Variables

边界：开发环境与服务端渲染都在 Node 里跑，读得到没加前缀的变量，所以「我本地能跑」不能证明「浏览器读得到」。这是与 Vite 的 `VITE_` 同一件事的两个前缀，混用会让一半变量静默变成 `undefined`。
