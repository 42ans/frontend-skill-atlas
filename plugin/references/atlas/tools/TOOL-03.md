---
id: TOOL-03
type: tell
stance: suggestion
title: 新 React 应用从官方推荐框架起步
summary: 自己拼 React + 路由 + 数据层，等于绕开了文档给的路
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "react@19"
snapshot: "2026-12-01"
evidence:
  - ref: react-19-docs
    loc: "Installation / Creating a React App"
    relation: quote
    note: 安装页把「开新应用」直接导流到推荐框架
    clause: "Installation > Creating a React App"
    url: "https://react.dev/learn/installation"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

要开一个新的 React 应用，从官方推荐的框架起步；只有「已有页面要加交互」时，才走「把 React 加进现有项目」那条路。

## 为什么

安装文档在「Creating a React App」里就是这么分的：想建新应用，用一个被推荐的框架创建；而「Add React to an Existing Project」是另一条独立的路。两条路的工程前提不同——前者由框架决定路由、数据与构建，后者要求你已有的构建链自己接上 React。

## 体征

新建项目时从空 HTML 起手，一个个装 `react`、`react-dom`、路由、状态与请求库，再自己拼构建配置；或者反过来，在一个已经能跑的服务端渲染站点里另起一套独立 React 应用，两套路由各管一半。

## 修复

新应用：按文档的框架列表选一个，用它的脚手架起。已有站点：走「Add React to an Existing Project」，让 React 只接管局部区域。

## 正例反例

正例：新项目从框架脚手架开始，路由与数据层随框架一起装好。
反例：先 `npm i react react-dom`，再从零装路由与打包器，把框架要替你决定的事重新决定一遍。

## 证据与边界

> "If you want to start a new React app, you can [create a React app](/learn/creating-a-react-app) using a recommended framework." —— Installation > Creating a React App

边界：文档没说「必须用框架」——它给的是入口分流，不是禁令。一个单页的小工具、或只嵌一处交互的老页面，用 `createRoot` 直接挂载是文档的另一条路（Add React to an Existing Project）。这条判的是「新应用」这个前提，前提不成立就不适用。
