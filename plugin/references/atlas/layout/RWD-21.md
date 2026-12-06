---
id: RWD-21
type: rule
stance: constraint
title: 屏幕尺寸不等于带宽
summary: 小屏也可能在光纤上，大屏也可能在 3G 上
domain: layout
scope: []
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: responsive-web-design
    loc: "p.145 / Ch.5 Becoming Responsive"
    relation: quote
    note: 把屏幕尺寸等同带宽是有风险的
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要把屏幕尺寸直接当成可用带宽的依据；按尺寸裁剪资源（给大屏发大图、给小屏发小图）是有风险的做法。

## 为什么
书的提醒是：在便携热点与支持 wifi 的手机时代，把屏幕尺寸自动等同于可用带宽是危险的（p.145）。屏幕小可能连着光纤，屏幕大可能在 3G 热点上；尺寸是显示能力，带宽是网络条件，两者没有稳定映射。

## 体征
只按 `min-width` 决定图片档位；平板拿到的图比手机还小（因为「平板=移动网络」）；大屏笔记本加载 4K 图在弱网上卡死。

## 修复
按**渲染尺寸与像素密度**决定图片档位（`srcset`/`sizes`，见 `IMO-09`），带宽相关的取舍交给网络信息 API 或省流模式，而不是设备尺寸。

## 正例反例
正例：同一图片按渲染宽度给档，浏览器自选。
反例：`if (isMobile) loadSmallImage()` 这种按设备分流的写法。

## 证据与边界
> "I mention these enhancements not because they’re necessarily the right approach; in the age of portable 3G hotspots and wifi-enabled phones, it can be dangerous to automatically equate a screen’s dimensions with the bandwidth available to it." —— p.145

边界：这条反对的是**把尺寸当带宽代理**；尺寸仍可用于决定**布局**（那是显示能力），两件事不要混。
