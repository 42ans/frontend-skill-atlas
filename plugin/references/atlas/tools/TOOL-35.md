---
id: TOOL-35
type: check
stance: constraint
severity: P1
title: `app/**/error.tsx` 必须是 Client Component
summary: 错误边界文件要 `'use client'`，默认导出回退组件
domain: tools
scope: [web]
platform: web
detect: scanner
source_tier: guideline
framework: "next@15.5.0"
snapshot: "2026-12-01"
evidence:
  - ref: next-js-docs
    loc: "Next.js 文档 / error.js / Examples / Global Error"
    relation: quote
    note: 这句话是 Good to know 里对「错误边界」这类组件的判定；同一页每个示例的首行注释又重复了一次
    clause: "error.js > Examples > Global Error > Good to know"
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/error"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

`app/` 下的 `error.tsx`（`error.js`）按错误边界用：文件首行加 `'use client'`，默认导出一个接收 `{ error, reset }` 的组件来渲染回退 UI。根级的 `global-error.tsx` 同样是 Client Component，并且要自带 `<html>` 与 `<body>`。

## 为什么

文档把 error 文件定位成「处理意外运行时错误并显示回退 UI」的地方，示例的组件签名是 `Error({ error, reset })`：`error` 是转发给该 Client Component 的 Error 实例，`reset` 用来尝试重新渲染这一段。而错误边界必须是 Client Component——文档在 Global Error 的 Good to know 里直接这么写，示例代码的首行也标着 `'use client'`。这条限制还带出一个副作用，就写在同一句里：既然是 Client Component，这些文件里不能导出 `metadata` / `generateMetadata`，`global-error` 要改标题得退回 React 的 `<title>`。

## 体征

`app/dashboard/error.tsx` 没有 `'use client'`；或 `'use client'` 被写在 import 之后、不再是指令；或默认导出的组件不接 `reset`，回退 UI 只剩一行「出错了」，用户除了刷新没有别的路；或在 `global-error.tsx` 里又写 `export const metadata`。

## 修复

首行写 `'use client'`；默认导出组件，props 取 `{ error, reset }`，把 `reset` 接到「重试」按钮上，把 `error` 交给错误上报（示例在 `useEffect` 里 `console.error(error)`）。要在根 layout / template 这一层也兜住，就另加 `app/global-error.tsx`，它自带 `<html>`、`<body>`。页面元数据仍留在该段的 page / layout 里（见 TOOL-34）。

## 正例反例

正例：`'use client'` 打头，`export default function Error({ error, reset })`，按钮 `onClick={() => reset()}`。
反例：没有 `'use client'` 的 `error.tsx`，组件里再写 `export const metadata`。

## 证据与边界

> "Error boundaries must be [Client Components](/docs/app/getting-started/server-and-client-components#using-client-components)" —— Next.js 文档 / error.js / Examples / Global Error

边界：这句原话落在 Global Error 小节，说的是「错误边界」这一类组件，同一页每个示例的首行注释也重复了它，所以对 `error.tsx` 与 `global-error.tsx` 都成立。文档没写忘了 `'use client'` 时的确切报错，扫描只认 `app/**/error.*` 缺该指令。`error.tsx` 管不到根 layout / template 的错误，那一层要 `global-error.tsx`——文档在 Global Error 一节就是把两者分开交代的。
