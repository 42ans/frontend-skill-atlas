---
id: IMO-12
type: rule
stance: suggestion
title: 静态图可以离线缓存
summary: Service Worker 装好就本地取，不回源
domain: perf
scope: []
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: image-optimization
    loc: "p.272 / Caching and Preloading"
    relation: quote
    note: SW 把文件存在本地，取用不必回源
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
用 Service Worker 在安装阶段把 logo、插图、首屏主图这类静态图缓存到本地；后续访问直接从本地取，不必回源。

## 为什么
书的说法是：Service Worker 能把文件缓存在浏览器本地，并在需要时取用而不必回到网络（p.272）。对反复访问的用户，这一步省掉的不只是下载时间，还有与服务器之间的往返延迟。

## 体征
每次访问都重新请求同一批 logo 与插图；弱网下首屏图片迟迟不出；PWA 离线打开没有图。

## 修复
在 SW 的 `install` 阶段预缓存关键静态图；对内容图用「先缓存后网络」或「网络优先、超时回退缓存」策略；版本变更时清理旧缓存。

## 正例反例
正例：logo 与首屏主图进预缓存，离线仍能显示。
反例：所有图片都走网络，断网时整页空白。

## 证据与边界
> "Service workers are able to cache files locally in the browser and retrieve them without needing to go back to the network." —— p.272

边界：首次访问仍须从网络下载；SW 只在 HTTPS（或 localhost）下可用。用户上传、随时变化的内容图不适合预缓存。
