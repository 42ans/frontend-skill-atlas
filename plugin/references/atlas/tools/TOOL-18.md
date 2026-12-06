---
id: TOOL-18
type: tell
stance: suggestion
title: 页面图片用 `next/image` 的 `<Image>`
summary: 裸 `<img>` 拿不到尺寸、格式与懒加载那套优化
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "next@15.5.0"
snapshot: "2026-12-01"
evidence:
  - ref: next-js-docs
    loc: "Next.js 文档 / Image Optimization"
    relation: quote
    note: 文档的第一句就是怎么做
    clause: "Image Optimization"
    url: "https://nextjs.org/docs/app/getting-started/images"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

页面里的内容图片用 `next/image` 的 `<Image>` 渲染，而不是裸 `<img>`。

## 为什么

文档「Image Optimization」的开头就是用法：从 `next/image` 导入 `<Image>`，然后在组件里渲染它。`<Image>` 要你把宽高交出来，它据此预留空间（避免布局抖动），并按需做尺寸与格式处理；裸 `<img>` 这些都要自己写。

## 体征

首屏大图写 `<img src="/hero.jpg">`，没有 `width`/`height`，加载后整页往下跳；同一张图在移动端照样下全尺寸；格式只有 JPEG，没有按浏览器能力换格式。

## 修复

改成 `<Image src="/hero.jpg" width={1200} height={630} alt="…" />`；远程图在配置里登记允许的域名，不要把图片域名写成通配。

## 正例反例

正例：列表里的头像用 `<Image>`，尺寸写死、`alt` 写清。
反例：`<img src="https://cdn.example.com/a.jpg">`，宽度交给 CSS。

## 证据与边界

> "To start using `<Image>`, import it from `next/image` and render it within your component." —— Image Optimization

边界：这是建议不是禁令——SVG、尺寸无法静态确定的图、或需要特殊处理的图（画布、地图瓦片）仍可直接用 `<img>`。用了 `<Image>` 也不等于图片就优化好了：远程域名要登记，`sizes` 不写会让响应式图选错档。
