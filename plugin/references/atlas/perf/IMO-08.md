---
id: IMO-08
type: rule
stance: suggestion
title: 按像素密度供图
summary: 高分屏拿满分辨率，普通屏不多传字节
domain: perf
scope: []
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: image-optimization
    loc: "p.228 / Responsive Images"
    relation: quote
    note: 用 srcset 按 DPR 给多份图源
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
用 `srcset` 按设备像素比提供多份图源：支持高分屏的设备拿到完整分辨率，不会因此变清晰的设备则不多传字节。

## 为什么
书的描述正是这个双赢：这让支持它的设备获得完整分辨率，同时不会向那些「更大也不会改善体验」的设备发送更大的文件（p.228）。像素密度描述符（`1x`/`2x`）表达的就是这件事。

## 体征
只有一份图源；2x 屏拿到的还是 1x 图（发虚）；或者反过来所有人都拿 2x（多传一倍字节）。

## 修复
同一张图给 `1x` 与 `2x` 两档（必要时 `3x`），用 `srcset="a.png 1x, a@2x.png 2x"`；`src` 保留 1x 作为兜底。

## 正例反例
正例：logo 给 1x/2x 两档，普通屏只下 1x。
反例：全站图片统一 2x，未压缩。

## 证据与边界
> "This gives you full resolution for devices that support it, without delivering larger file sizes than necessary to devices where it won’t improve the user experience." —— p.228

边界：显示宽度随视口大幅变化时，应改用宽度描述符（`w` + `sizes`，见 `IMO-09`），因为差异已不只是密度；两种描述符不可混用在同一个 `srcset` 里。
