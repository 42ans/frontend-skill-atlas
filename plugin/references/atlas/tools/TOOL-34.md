---
id: TOOL-34
type: check
stance: constraint
severity: P1
title: `metadata` 只能从 Server Component 的 page/layout 导出
summary: Client Component 里导出 metadata 不在支持范围内
domain: tools
scope: [web]
platform: web
detect: scanner
source_tier: guideline
framework: "next@15.5.0"
snapshot: "2026-12-01"
evidence:
  - ref: next-js-docs
    loc: "Next.js 文档 / generateMetadata / generateMetadata function"
    relation: quote
    note: 原文整句是 The metadata object and generateMetadata function exports are…，主语含内联代码，引文取后半句，限制本身没有截断
    clause: "generateMetadata > generateMetadata function > Good to know"
    url: "https://nextjs.org/docs/app/api-reference/functions/generate-metadata"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

页面元数据用 `layout` / `page` 里的 `export const metadata`（静态）或 `export async function generateMetadata`（动态）声明；这两个导出只在 Server Component 里被支持，所以不要把它们写进标了 `'use client'` 的组件文件。

## 为什么

`metadata` 与 `generateMetadata` 是渲染期由框架解析、再由框架生成对应 `<head>` 标签的东西：文档说 Next.js 会自己解析元数据并生成相关标签，所以它必须发生在服务端渲染那一段。文档把这两个导出限定在 Server Components——文件一旦标 `'use client'`，整片组件与它的 import 都进客户端，元数据导出在那里不在支持范围内，写了也不会按该段的元数据生效。同一节的 Good to know 还补了两条相邻规则：同一个路由段不能同时导出 `metadata` 与 `generateMetadata`；文件级元数据（favicon、opengraph-image 之类）优先级更高，会盖掉对象式声明。

## 体征

`'use client'` 打头的 `page.tsx` 里还留着 `export const metadata = { title: '…' }`；把 metadata 挂在 `components/` 里某个 client 组件的导出上，指望它给页面加标题；一个文件里同时有 `export const metadata` 和 `export async function generateMetadata`。

## 修复

把元数据挪到该路由段的 `page` 或 `layout`（Server Component）里；要随路由参数或外部数据变化就换成 `generateMetadata`，从 `props` 拿 `params`、`searchParams`。交互仍放在 client 子组件里，由 server 的 page 把它组合进来（见 TOOL-16），不必为了一段交互把 page 整体标成 client。

## 正例反例

正例：`app/blog/page.tsx` 是 Server Component，顶部 `export const metadata = { title: 'Blog' }`，交互按钮由它 import 的 client 组件承担。
反例：`'use client'` 开头的 `app/blog/page.tsx`，下面又写 `export const metadata = { title: 'Blog' }`。

## 证据与边界

> "function exports are **only supported in Server Components**." —— Next.js 文档 / generateMetadata / generateMetadata function

边界：文档只说这两个导出「只在 Server Components 里被支持」，没写 Client Component 里写下去的具体报错形态（被忽略还是编译期报错），所以扫描只认「同一文件既有 `'use client'` 指令、又有这两个导出」这个自相矛盾，不去猜运行时结果。文件级元数据（favicon、opengraph-image 等）走另一套文件约定，不受这条管；`global-error.jsx` 那种必须是 Client Component 的文件也天然不能导出元数据，那属于 TOOL-35 的地盘。
