---
id: TOOL-15
type: rule
stance: constraint
severity: P2
title: `app/` 下的页面默认就是 Server Component
summary: 不用加指令；加了 `'use client'` 反而把数据获取推回浏览器
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "next@15.5.0"
snapshot: "2026-12-01"
evidence:
  - ref: next-js-docs
    loc: "Next.js 文档 / Server and Client Components"
    relation: quote
    note: 默认值写在第一句，不是可选项
    clause: "Server and Client Components"
    url: "https://nextjs.org/docs/app/getting-started/server-and-client-components"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

在 App Router 里，`app/` 下的 layout 与 page 默认就是 Server Component，可以直接取数据、在服务端渲染，不需要额外指令。

## 为什么

文档在「Server and Client Components」第一段就说清默认值：layouts 与 pages 默认是 Server Components，因此可以把数据获取与服务端渲染放在那里。加了 `'use client'` 的组件会进客户端包，数据获取也随之下移到浏览器——本来能在服务端做完的事变成一次往返。

## 体征

每个 page 顶部无条件写 `'use client'`；或者在 page 里用 `useEffect` + `fetch` 去取首屏数据，明明可以在服务端直接读。另一种症状是为了用某个 hook，把整页标成 client，连带把不该下发的依赖打进 bundle。

## 修复

默认保持 server：直接在 async page 里取数据、渲染。只有确实需要状态、事件处理或浏览器 API 的那一小块，抽成独立文件加 `'use client'`（见 TOOL-16）。

## 正例反例

正例：`app/orders/page.tsx` 是 async 函数，服务端查完数据直接渲染列表。
反例：`'use client'` 打头的 page，再用 `useEffect` 在挂载后拉同一份数据。

## 证据与边界

> "By default, layouts and pages are [Server Components](https://react.dev/reference/rsc/server-components), which lets you fetch data and render parts of your UI on the server" —— Server and Client Components

边界：Server Component 不能读 `window`、不能用状态与事件处理——这些场合必须转 client，那不是违规。这条判的是「本来能留在服务端却推到了客户端」，不是「不许用 client component」。
