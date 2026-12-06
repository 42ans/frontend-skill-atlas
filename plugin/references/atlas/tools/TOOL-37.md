---
id: TOOL-37
type: rule
stance: constraint
severity: P1
title: 用 `use()` 读 Promise 的前提：缓存、Suspense 边界、不 try/catch
summary: 缓存的 Promise、Suspense 边界、别塞进 try/catch
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "react@19"
snapshot: "2026-12-01"
evidence:
  - ref: react-19-docs
    loc: "React 文档 / use(promise) 的 Caveats"
    relation: quote
    note: 缓存不是优化建议，是 use(promise) 的固定要求
    clause: "use(promise) / Caveats"
    url: "https://react.dev/reference/react/use#promise-caveats"
  - ref: react-19-docs
    loc: "React 文档 / Fetching data with use"
    relation: quote
    note: 挂起时由最近的 Suspense 边界显示 fallback
    clause: "Fetching data with use"
    url: "https://react.dev/reference/react/use#fetching-data-with-use"
  - ref: react-19-docs
    loc: "React 文档 / Troubleshooting: Suspense Exception: This is not a real error!"
    relation: quote
    note: 这条报错的成因就是 use 被 try/catch 接住
    clause: "I'm getting an error: Suspense Exception: This is not a real error!"
    url: "https://react.dev/reference/react/use#suspense-exception-error"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

用 `use()` 读 Promise 时，Promise 必须来自缓存（渲染函数里不能新建），组件要在 Suspense 边界内；错误交给 Error Boundary，不能把 `use` 包进 try/catch。

## 为什么

文档的 Caveats 把这几条并排列出：Promise 要缓存，好让同一实例在多次渲染间复用；`use` 不能写在 try/catch 里，因为它内部靠抛异常与 Suspense 集成，被 catch 接住这次挂起就没了。Troubleshooting 把后果写成了一句报错——「Suspense Exception: This is not a real error!」。不缓存的代价写在 Pitfall 里：渲染里新建的 Promise 每次渲染都换一个，fallback 反复出现，内容一直出不来。

## 体征

组件里出现 `try { const data = use(promise) } catch (e) { … }`；控制台报「Suspense Exception: This is not a real error!」，或者错误被本地 catch 吃掉、界面停在 loading；`use(fetch('/api/albums'))` 把取数写在渲染里，每渲染一次 fallback 闪一次。

## 修复

Promise 在渲染之外创建（事件处理、路由 loader、Server Component），或由模块级缓存、框架的缓存给出，保证同一份数据拿到同一实例；`use` 直接写在渲染里，外面包 Suspense、再套 Error Boundary；不要为了绕开挂起去读 `promise.status` 这类字段。

## 正例反例

正例：`const albums = use(fetchData('/albums'))`（`fetchData` 是带缓存的取数函数），外面 `<Suspense fallback={<Loading />}>`，再外面一层 `<ErrorBoundary>`。
反例：`function Albums() { try { const albums = use(fetch('/albums')); return <ul>{…}</ul> } catch (e) { return <p>{e.message}</p> } }` —— 既在渲染里新建 Promise，又用 try/catch 接挂起。

## 证据与边界

> "Promises passed to `use` must be cached so the same Promise instance is reused across re-renders." —— use(promise) 的 Caveats
> "The component suspends while the Promise is pending, and React displays the nearest Suspense fallback." —— Fetching data with use
> "You are calling `use` inside a try-catch block. `use` throws internally to integrate with Suspense, so it cannot be wrapped in try-catch." —— Troubleshooting: Suspense Exception: This is not a real error!

边界：这条管的是用 `use` 读 Promise，不管 `use(context)`——读 Context 不需要缓存，也不涉及挂起。缓存由谁提供取决于你的数据层（框架、模块级 Map、Suspense 数据源都行），本条只要求「同一实例复用」这个结果。`use` 可以写在条件与循环里，但不能根据 Promise 自身的状态决定要不要调用它。
