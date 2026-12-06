---
id: RU-LY-03
type: rule
stance: suggestion
title: 内容需要多宽就只给多宽
summary: 内容只需要 600px，就别让它占满整个屏幕
domain: layout
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.76 / Ch.3 Layout and Spacing"
    relation: quote
    note: 原书直接说只需要 600px 就用 600px
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
内容只需要 600px 宽，就只用 600px，不必占满可用的画布。

## 为什么
原书说：把东西摊开或者做得不必要地宽，只会让界面更难解读；而四周多留一点空间从来不会有问题（p.76）。

## 体征
1440px 屏上，登录表单、设置项、文章正文被拉满整个宽度；输入框一行 1200px，正文一行超过 150 个字符，换行处要横向追着读。为了填满宽度，标签和输入框之间被拉开几百像素。

## 修复
给内容容器一个按内容定的 max-width（例如设置页 600px、文章 720px；720px 为应用值，非原书），去掉 width: 100% 的满宽；多出来的空间留白。宽度值从间距尺度里取，不要现编。

## 正例反例
正例：设置页表单 600px 宽居中，两边留白。
反例：表单 width: 100%，在 2K 屏上输入框宽 1800px，每行标签离输入框 400px。

## 证据与边界
> "If you only need 600px, use 600px." —— p.76

原书紧接着（p.77）说：不要因为导航是满宽的就让别的区块也满宽——「不必占满」针对的是内容块，不是每一个元素。数据表格、看板、需要横向铺开对照的界面不适用。
