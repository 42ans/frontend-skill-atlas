---
id: IMO-11
type: rule
stance: constraint
title: 别用时间戳破缓存
summary: 每加一次参数，缓存就永久失效
domain: perf
scope: []
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: image-optimization
    loc: "p.268 / Caching and Preloading"
    relation: quote
    note: 时间戳改的是缓存键，用户再也命中不了缓存
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要在图片 URL 上追加时间戳来强制更新。那样改的是缓存键：用户拿到了新版本，却从此命中不了缓存。

## 为什么
书的解释很直接：这样做改变了被缓存的 URL，用户虽然能拿到最新版本，但因为请求的 URL 一直被认为是新的，可能永远无法从缓存中受益（p.268）。「破缓存」这个说法容易误导——它破的不是服务端缓存，而是用户侧的每一次复用。

## 体征
图片地址形如 `logo.png?t=1699999999`；每次发布所有图片 URL 都变；回头客的图片请求依然全是 200 而不是 304/缓存命中。

## 修复
用文件名版本化（`logo.4f2a1b.png`）或构建期 revving：内容变则文件名变，不变则 URL 不变，配长缓存头。

## 正例反例
正例：`icon.9c8f21.svg` + `Cache-Control: max-age=31536000, immutable`。
反例：`icon.svg?v=时间戳`，每次发布都重下所有图。

## 证据与边界
> "This changes the url being cached and can mean that while users will get the latest version, they may never benefit from caching as the url being requested is always considered different." —— p.268

边界：这条针对**用于版本控制**的时间戳；探测「是否已更新」的短参数同样会降命中率。图片一次生成、永不变更时不涉及。
