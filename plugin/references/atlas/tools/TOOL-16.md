---
id: TOOL-16
type: rule
stance: constraint
severity: P2
title: `'use client'` 加在具体交互组件上
summary: 标在哪个文件，它的全部 import 与子组件都进客户端包
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "next@15.5.0"
snapshot: "2026-12-01"
evidence:
  - ref: next-js-docs
    loc: "Next.js 文档 / Server and Client Components > Using Client Components"
    relation: quote
    note: 文档给的减包方法就是「加到具体交互组件上」
    clause: "Using Client Components"
    url: "https://nextjs.org/docs/app/getting-started/server-and-client-components"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

把 `'use client'` 加在最靠近交互的那个组件文件上，而不是把一大片 UI 整体标成 client。

## 为什么

文档在「Using Client Components」里讲了机制：`'use client'` 声明的是 Server 与 Client 模块图之间的边界，一个文件被标记后，它 import 的一切与全部子组件都被算作客户端包的一部分。所以边界画得越高，进客户端的东西越多。文档为此专门给了减法：为减小客户端包，把指令加在具体的交互组件上，而不是把大片 UI 标成 Client Components。

## 体征

`app/layout.tsx` 或整页组件顶部写 `'use client'`；一个按钮需要状态，结果整张卡片、整个列表都变成 client；bundle 分析里出现只在服务端用得到的库。

## 修复

把需要状态/事件的那一小块抽成独立文件，只在那个文件顶部加 `'use client'`；父组件保持 server，把需要的值当 props 传下去。

## 正例反例

正例：`components/like-button.tsx` 顶部 `'use client'`，父级列表仍是 server component。
反例：`app/page.tsx` 顶部 `'use client'`，只为了一个点赞按钮。

## 证据与边界

> "To reduce the size of your client JavaScript bundles, add `'use client'` to specific interactive components instead of marking large parts of your UI as Client Components." —— Using Client Components

边界：边界一旦划定，子组件不必重复加指令——重复加不会缩小包，也不会扩大包，只是多余。这条判的是边界的位置，不是「有没有加」。
