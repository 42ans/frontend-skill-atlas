---
id: TOOL-11
type: check
stance: constraint
severity: P1
title: React 19 用 `createRoot` 挂载，不再 `ReactDOM.render`
summary: 旧的 render 入口在 19 里被移除，残留就是运行时崩
domain: tools
scope: [web]
platform: web
detect: scanner
source_tier: guideline
framework: "react@19"
snapshot: "2026-12-01"
evidence:
  - ref: react-19-docs
    loc: "React 19 Upgrade Guide / Removed: ReactDOM.render"
    relation: quote
    note: 升级指南点名两个 API 的一对一替换
    clause: "Removed: ReactDOM.render"
    url: "https://react.dev/blog/2024/12/05/react-19#removed-reactdom-render"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

React 19 的单页挂载入口用 `react-dom/client` 的 `createRoot`，不再有 `ReactDOM.render`。

## 为什么

升级指南在「Removed: `ReactDOM.render`」里写明它被移除，并指出要迁到 `createRoot`。这不是弃用警告，是直接消失：调用处会拿到 `undefined` 并抛错。同一批被移除的还有 `hydrate`（见 TOOL-12），两者是同一个换入口的动作。

## 体征

入口文件里 `import ReactDOM from 'react-dom'` 之后调 `ReactDOM.render(<App />, el)`；升级到 19 后白屏，控制台报 `ReactDOM.render is not a function`。或混着两套：一处 `createRoot`、另一处仍是旧入口，导致同一容器被挂两次。

## 修复

改成 `import { createRoot } from 'react-dom/client'`，然后 `createRoot(el).render(<App />)`。同一个容器只创建一次 root，重复调用 `createRoot` 于同一节点会给出警告。

## 正例反例

正例：`createRoot(document.getElementById('root')).render(<App />)`。
反例：`ReactDOM.render(<App />, document.getElementById('root'))`。

## 证据与边界

> "In React 19, we're removing `ReactDOM.render` and you'll need to migrate to using [`ReactDOM.createRoot`](https://react.dev/reference/react-dom/client/createRoot):" —— Removed: ReactDOM.render

边界：React 18 起 `createRoot` 就是新入口，18 里旧 API 只是警告；这条的硬边界在 19。服务端渲染不要用 `createRoot`（那是 `hydrateRoot` 的事）。扫描按 `ReactDOM.render(` 的字面调用报，动态取值绕过去的漏报，不误报。
