---
id: TOOL-33
type: check
stance: constraint
severity: P1
title: `app/**/route.ts` 按 HTTP 方法名导出处理函数
summary: 导出的是 GET/POST 这类方法函数，不是页面组件
domain: tools
scope: [web]
platform: web
detect: scanner
source_tier: guideline
framework: "next@15.5.0"
snapshot: "2026-12-01"
evidence:
  - ref: next-js-docs
    loc: "Next.js 文档 / route.js / Reference / HTTP Methods"
    relation: quote
    note: 支持的方法就是这些导出名，示例逐个列出函数签名
    clause: "route.js > Reference > HTTP Methods"
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/route"
  - ref: next-js-docs
    loc: "Next.js 文档 / route.js / Examples / Non-UI Responses"
    relation: quote
    note: 返回的是响应内容，不是页面组件
    clause: "route.js > Examples > Non-UI Responses"
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/route"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

`app/` 下的 `route.ts`（`route.js`）里，为每个要响应的 HTTP 方法导出一个同名处理函数：`export async function GET(request)`、`export async function POST(request)` 等；函数自己返回一个响应对象（文档示例用 Web 的 `Response`，如 `Response.json(...)`、`new Response(...)`），而不是导出一个页面组件。

## 为什么

文档把 route 文件的模型定成「一个路径一套请求处理函数」：它让你为给定路由创建自定义请求处理函数，走的是 Web 的 Request / Response API；支持的方法被明确列成 GET、POST、PUT、PATCH、DELETE、HEAD、OPTIONS。也就是说入口不是「导出组件让框架渲染页面」，而是「按方法名导出函数，由函数把响应交回去」。同页的 Non-UI Responses 进一步把这一点说白：Route Handler 可以返回非 UI 内容，XML、纯文本、JSON 都行——接口的产物是响应，页面才是 UI。

## 体征

`app/api/orders/route.ts` 里写 `export default async function handler(request)`；或方法函数返回普通对象 `{ ok: true }`，没包成 `Response`；或文件里放了 JSX 组件当接口用；或需要 DELETE 却只导出了 POST。

## 修复

按方法名导出，并显式把响应返回出去。文档第一个示例的形态就是最短写法：`export async function GET() { return Response.json({ message: 'Hello World' }) }`；要自定义状态码与响应头就 `return new Response('Success!', { status: 200 })`。只实现一部分方法就只导出那几项；`OPTIONS` 可以省略，同页注释写明没定义时 Next.js 会自动补一个并带 `Allow` 头。

## 正例反例

正例：`export async function GET() { return Response.json({ ok: true }) }`，路径即接口。
反例：`export default async function handler(request) { return { ok: true } }`——既没有方法名导出，返回的也不是响应。

## 证据与边界

> "A **route** file allows you to create custom request handlers for a given route. The following [HTTP methods](https://developer.mozilla.org/docs/Web/HTTP/Methods) are supported:" —— Next.js 文档 / route.js / HTTP Methods

> "You can use Route Handlers to return non-UI content." —— Next.js 文档 / route.js / Non-UI Responses

边界：文档列的是「支持哪些方法」与「用 Web Request / Response」，并没有写默认导出时的具体报错，所以扫描只把 `app/**/route.*` 里出现 `export default` 且没有任何方法名导出的文件标成可疑，不判定运行时行为。这份文档通篇用 Web 的 `Response`，`NextResponse` 一次都没出现（`NextRequest` 只在 Parameters 一节被说成 Web Request 的扩展），所以本条不对 `NextResponse` 下断言。
