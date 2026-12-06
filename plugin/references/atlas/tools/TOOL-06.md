---
id: TOOL-06
type: rule
stance: constraint
severity: P2
title: `public/` 里的文件用根绝对路径引用
summary: 写 `public/icon.png` 会 404，要写 `/icon.png`
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "vite@7.1.0"
snapshot: "2026-12-01"
modality_check: "原文是 should always（强建议），断言写成「一律用根绝对路径」是对它的直译，不是把「不需要」写成「禁止」；2026-12-01 对 Vite 文档 The public Directory 核过"
evidence:
  - ref: vite-docs
    loc: "Vite 文档 / The `public` Directory"
    relation: quote
    note: 文档给的正误对照就是这个
    clause: "Static Asset Handling > The public Directory"
    url: "https://vite.dev/guide/assets#the-public-directory"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

`public/` 里的文件在源码中一律用根绝对路径引用：`public/icon.png` 写成 `/icon.png`。

## 为什么

`public/` 的文件在构建时被原样拷到产物根，不经过导入、不加哈希、不做路径变换。因此源码里写 `public/icon.png`，构建后这个路径不存在——浏览器请求的是 `/public/icon.png`。文档在「The `public` Directory」里用同一条正误对照讲清了这件事。

## 体征

`<img src="public/logo.png">`、`background: url(public/bg.jpg)`；开发服务器下可能还能看到图（它按文件系统兜底），构建后一律 404，或者路径里多出一层 `public/`。

## 修复

改成以 `/` 开头：`/logo.png`、`url(/bg.jpg)`。反过来，需要被引用、被哈希、被压缩的资源放进 `src/assets/` 用 import 引入。

## 正例反例

正例：把 `public/icon.png` 写成 `<img src="/icon.png">`。
反例：把同一文件写成 `<img src="public/icon.png">`。

## 证据与边界

> "Note that you should always reference `public` assets using root absolute path - for example, `public/icon.png` should be referenced in source code as `/icon.png`." —— The public Directory

边界：部署在子路径时，根绝对路径由 `base` 前缀化，所以写 `/icon.png` 仍然成立——不要为了子路径把它改成相对路径。CSS 里的 `url()` 与 import 的解析规则不同，`public/` 的资源在 CSS 里同样用 `/` 开头。
