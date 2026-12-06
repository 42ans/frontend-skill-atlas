---
id: TOOL-12
type: check
stance: constraint
severity: P1
title: React 19 水合用 `hydrateRoot`
summary: SSR 页面在客户端接管的入口换了，`ReactDOM.hydrate` 已移除
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "react@19"
snapshot: "2026-12-01"
evidence:
  - ref: react-19-docs
    loc: "React 19 Upgrade Guide / Removed: ReactDOM.hydrate"
    relation: quote
    note: 原文这句缺一个 and，照录
    clause: "Removed: ReactDOM.hydrate"
    url: "https://react.dev/blog/2024/12/05/react-19#removed-reactdom-hydrate"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

服务端渲染的页面在客户端接管时用 `hydrateRoot`，不再用 `ReactDOM.hydrate`。

## 为什么

升级指南把 `ReactDOM.hydrate` 列进移除清单，并给出 `hydrateRoot` 作为替代。水合与挂载是两件事：挂载是空容器里新建树，水合是把已存在的服务端 HTML 接上事件与状态。用错入口的代价不是慢一点，而是整棵树被重建、首屏闪一下、已输入的内容丢掉。

## 体征

`import ReactDOM from 'react-dom'` 后调 `ReactDOM.hydrate(<App />, el)`；或升级后控制台报 `hydrate is not a function`。另一种症状是「水合了但整页重绘」——用了 `createRoot` 去接管服务端渲染的 HTML。

## 修复

改成 `import { hydrateRoot } from 'react-dom/client'`，然后 `hydrateRoot(el, <App />)`。水合的 HTML 必须是同一次渲染的结果，否则会出现水合不匹配（mismatch）警告。

## 正例反例

正例：`hydrateRoot(document.getElementById('root'), <App />)`。
反例：`ReactDOM.hydrate(<App />, document.getElementById('root'))`。

## 证据与边界

> "`ReactDOM.hydrate` was deprecated in [March 2022 (v18.0.0)](https://react.dev/blog/2022/03/08/react-18-upgrade-guide)." —— Removed: ReactDOM.hydrate
> "In React 19, we're removing `ReactDOM.hydrate` you'll need to migrate to using [`ReactDOM.hydrateRoot`](https://react.dev/reference/react-dom/client/hydrateRoot)," —— Removed: ReactDOM.hydrate

边界：只有「服务端已经吐出 HTML」时才该水合；纯客户端挂载用 `createRoot`（见 TOOL-11）。静态生成但客户端不需要交互的页面，连水合都可以省。这条按代码结构判，扫不出「这段 HTML 是不是服务端渲染的」，所以不写成静态检查。
