---
id: RWD-13
type: rule
stance: suggestion
title: 断点按视口宽度，不按设备宽度
summary: 用 max-width，窄的桌面窗口也会进小屏样式
domain: layout
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: responsive-web-design
    loc: "p.90 / Ch.4 Media Queries"
    relation: quote
    note: max-width 让窄窗口与小屏共用一套样式
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
断点要用 `max-width`（视口宽度），不要用 `max-device-width`（设备屏幕宽度）。前者让窄的桌面窗口也命中同一套小屏样式。

## 为什么
书的理由是直接的结果：因为我们用的是 `max-width` 而不是 `max-device-width`，桌面或笔记本上更窄的浏览器窗口同样会进入这个「小屏友好」区间（p.90）。设备宽度描述的是硬件，用户拉窄窗口时它不变，于是布局不响应——那就不叫响应式了。

## 体征
桌面浏览器窗口拉到半屏，布局仍是三列；手机上横向转屏后栅格不变；用设备像素比的媒体查询来区分「手机」。

## 修复
断点一律用 `min-width` / `max-width`（视口），必要时配 `orientation`、`pointer` 等能力查询；不要用设备宽度或 UA 判断。

## 正例反例
正例：窗口缩到栏宽以下，列表自动从三列变单列。
反例：`max-device-width: 480px` 只在特定手机命中，桌面窄窗照旧拥挤。

## 证据与边界
> "But since we’re using max-width, not max-device-width, narrower browser windows on your desktop or laptop will apply this “small screen”-friendly range as well." —— p.90

边界：断点仍然要按**内容**该在何处换行来定，不是按设备清单凑数——这条只说度量对象是视口。
