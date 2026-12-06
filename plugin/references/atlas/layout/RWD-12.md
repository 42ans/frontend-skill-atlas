---
id: RWD-12
type: rule
stance: constraint
title: 先查特性支持再写查询
summary: 媒体查询特性在目标浏览器上不一定存在
domain: layout
scope: []
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: responsive-web-design
    loc: "p.86 / Ch.4 Media Queries"
    relation: quote
    note: 先查目标设备与浏览器支持哪些特性
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
使用某个媒体查询特性（`pointer`、`hover`、`resolution`、`prefers-*` 等）之前，先查清目标设备与浏览器到底支持到什么程度，并据此实测。

## 为什么
书给的教训是：彻底调查目标设备与浏览器对查询特性的支持，并相应地测试（p.86）。媒体查询不会报错——不支持的查询只是**整段不生效**，于是你以为写了「触屏专用样式」，其实从来没应用过。

## 体征
用了 `@media (hover: hover)` 却没在触屏机上验证；依赖 `prefers-color-scheme` 却没有回退；某个断点在某浏览器里像没写过。

## 修复
按 caniuse/官方文档核对目标矩阵；每条能力查询都要有「不满足时」的基础样式；在真机与目标浏览器上各验一遍。

## 正例反例
正例：`(hover: hover)` 增强样式，基础样式在触屏上照样可用。
反例：把关键交互只写在 `(pointer: fine)` 里。

## 证据与边界
> "The moral of this story? Research your target devices and browsers thoroughly for the query features they do support, and test accordingly." —— p.86

边界：这条针对**能力查询**（feature queries）；纯宽度的 `min-width` 支持面极广，不必为它做同等调查。
