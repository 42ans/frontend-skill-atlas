---
id: IMO-10
type: rule
stance: suggestion
title: 版本化的资源才能长缓存
summary: 文件名带 hash 的可以缓存一年，不带的只能短缓存
domain: perf
scope: []
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: image-optimization
    loc: "p.261 / Caching and Preloading"
    relation: quote
    note: 版本化与缓存时长是一对
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
带版本号（文件名含 hash）的图片可以设置长 `max-age`（如一年）；未被版本化的资源必须给较短的缓存时长。两者不能同时省略。

## 为什么
书把这对关系写明：版本化的图片或脚本可以长期缓存，而未版本化的资源很可能需要更短的缓存时间，才能保证用户拿到新版本（p.261）。长缓存与「更新能到达」是一对矛盾，只有文件名版本化能同时满足。

## 体征
所有资源统一 `max-age=3600`（既不敢长缓存、又频繁回源）；或者反过来 `max-age=31536000` 却没有版本化，改图不生效。

## 修复
构建期给静态资源加内容 hash，配 `immutable` 长缓存；HTML 入口本身短缓存或不缓存，让它指向新文件名。

## 正例反例
正例：`hero.8a1f.css` 缓存一年，`index.html` 不缓存。
反例：`hero.png` 缓存一年，替换后用户看不到新图。

## 证据与边界
> "Versioned images or JavaScript can be cached for a long period of time, while resources that are not versioned likely need a shorter cache time so that users are guaranteed to get a fresh version." —— p.261

边界：用户上传、内容随时变化的图片不适用长缓存；这类资源通常要按对象存储的 ETag 或短 TTL 处理。
