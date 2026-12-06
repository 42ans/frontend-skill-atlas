---
id: TOOL-60
type: tell
stance: constraint
severity: P1
title: v4 只支持现代浏览器：Safari 16.4 / Chrome 111 / Firefox 128
summary: v4 依赖 @property 与 color-mix，旧浏览器整包不工作
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "tailwindcss@4.3.3"
snapshot: "2026-12-01"
evidence:
  - ref: tailwind-docs
    loc: "Tailwind 文档 / Browser requirements"
    relation: quote
    note: 升级指南写明 v4 依赖的现代 CSS 特性与「旧浏览器不工作」
    clause: "Browser requirements"
    url: "https://tailwindcss.com/docs/upgrade-guide#browser-requirements"
  - ref: tailwind-docs
    loc: "Tailwind 文档 / Browser requirements"
    relation: quote
    note: 文档给出的唯一退路是留在 v3.4
    clause: "Browser requirements"
    url: "https://tailwindcss.com/docs/upgrade-guide#browser-requirements"
  - ref: tailwind-docs
    loc: "Tailwind 文档 / Browser support"
    relation: quote
    note: 兼容性页把三个最低版本逐个列出来
    clause: "Browser support"
    url: "https://tailwindcss.com/docs/compatibility#browser-support"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

v4 的浏览器基线是 Safari 16.4、Chrome 111、Firefox 128；低于这些版本的浏览器不在这条基线内，要覆盖它们就留在 v3.4，别升 v4。

## 为什么

升级指南的说法不是「建议」，而是「设计目标」：v4 面向现代浏览器，核心功能依赖 `@property` 与 `color-mix()` 这类现代 CSS，并且明确写了 v4 在旧浏览器上不会工作。兼容性页把同样的三个版本列成「框架核心功能所依赖的浏览器版本」。也就是说这不是写法层面的兼容：核心功能直接建立在旧引擎没有的特性上，文档的结论是 v4 在旧浏览器上不会工作。

## 体征

项目升到了 v4，而 `browserslist` 或验收清单还停在 iOS 15 / Safari 15 这一档；需求里写着要兼容旧安卓 WebView 或 IE；真实旧设备上打开是「有 HTML 没样式」，而不是某几个圆角不对。

## 修复

把目标浏览器基线定到 Safari 16.4 / Chrome 111 / Firefox 128 起，再引 v4。覆盖要求比这更旧时，文档给的方案是留在 v3.4 直到浏览器支持要求变化——不要一边升 v4 一边承诺旧浏览器，那部分只能另出一条降级产物。

## 正例反例

正例：项目 README 写明「支持 Safari 16.4+ / Chrome 111+ / Firefox 128+」，再升到 v4。
反例：升到 v4 之后，验收还要过一台 iOS 15 的旧机器。

## 证据与边界

> "Tailwind CSS v4.0 is designed for modern browsers and targets Safari 16.4, Chrome 111, and Firefox 128." —— Browser requirements

> "If you need to support older browsers, we recommend sticking with v3.4 for now." —— Browser requirements

> "Tailwind CSS v4.0 is designed for and tested on modern browsers, and the core functionality of the framework specifically depends on these browser versions:" —— Browser support

边界：这是框架的最低基线，不是「别用现代 CSS」。文档另有一句说明 `field-sizing`、`@starting-style` 这类前沿特性支持面更窄、用不用取决于你目标浏览器——那类判断各有各的边界，别拿本条一刀切。基线只约束「能不能用 v4」，不约束你选哪一档更老的浏览器做兼容承诺，那属于产品决策。
