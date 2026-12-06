---
id: TOOL-08
type: rule
stance: constraint
severity: P2
title: 部署到子路径要设 `base`
summary: 不设 base，构建产物里的资源路径会指向站点根，整页白屏
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "vite@7.1.0"
snapshot: "2026-12-01"
evidence:
  - ref: vite-docs
    loc: "Vite 文档 / Build / Public Base Path"
    relation: quote
    note: 说明 base 改的是构建期重写，不是运行时拼路径
    clause: "Building for Production > Public Base Path"
    url: "https://vite.dev/guide/build#public-base-path"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

部署在嵌套的公开路径下时，在配置里设 `base`；构建时所有资源路径会据此重写。

## 为什么

文档在「Public Base Path」里写的就是这件事：如果项目要部署在一个嵌套的公开路径下，指定 `base` 选项，所有资源路径都会相应重写。重写发生在构建期，所以运行时不需要再拼前缀——这也是为什么靠相对路径或运行时常量补前缀的做法总是漏掉一两处。

## 体征

站点部署在 `https://example.com/app/` 下，页面白屏，控制台里一批 `/assets/index-xxxx.js` 请求 404；同一份产物放在域名根下却正常。或者 `index.html` 里资源是 `/assets/…`，而路由跳转后子页面又能加载——典型的「只差一个前缀」。

## 修复

在 `vite.config` 里写 `base: '/app/'`（带首尾斜杠，与部署路径一致），重新构建。用哈希路由、没有服务端重写的静态托管，同样靠 `base` 而不是靠改资源路径。

## 正例反例

正例：部署到 `/app/` 时设 `base: '/app/'`，产物里是 `/app/assets/index-xxxx.js`。
反例：不设 `base`，构建后在服务器上手工把 `dist/` 里的路径全替换成 `/app/`。

## 证据与边界

> "If you are deploying your project under a nested public path, simply specify the [`base` config option](/config/shared-options.md#base) and all asset paths will be rewritten accordingly." —— Public Base Path

边界：`base` 只解决「资源路径前缀」。服务端路由回退（SPA 刷新 404）不是它的事，那要托管方配 rewrite；绝对路径的 `public/` 引用也仍然写 `/x`，由 `base` 统一前缀化。
