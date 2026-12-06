---
id: WEB-03
type: rule
stance: constraint
title: 图片要带显式宽高，别等它到了才占位
summary: 不写 width/height，图片一到位，下方内容整体往下跳
domain: layout
scope: [web]
platform: web
severity: P2
detect: scanner
source_tier: wheel
evidence:
  - ref: web-interface-guidelines
    loc: "command.md / Images"
    relation: quote
    clause: "<img> needs explicit width and height"
    url: "https://github.com/vercel-labs/web-interface-guidelines"
    note: 显式 width/height 让浏览器在图片到达前算出占位高度，避免 CLS
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

每个 `<img>` 都要写显式 `width` 与 `height`；原文给的理由是防 CLS 布局偏移。

## 为什么

图片刚进文档时高度是 0，浏览器不等文件就按 0 排版。文件一到那块地方长高，下面内容整体下移——用户读到一半的字被挪走。写了宽高，浏览器先算好占位、留空框，图片到了只填空框，版面不动；只写 `src` 就得等网速（我们的解释）。

## 体征

弱网下首屏文字「跳」一下，幅度约等于图片高度；窄屏比桌面明显。复现：限速慢速 3G 刷新并录屏，位移都落在图片解码完成的那一帧。

## 修复

给每个 `<img>` 写实际的 `width` 与 `height`（取设计稿像素即可：浏览器只用它算比例，CSS 的 `width: 100%; height: auto` 仍能让显示尺寸自适应）。比例不固定的图（用户上传、可裁剪）用容器宽高比兜住；上 `srcset` 时宽高比照样要写。后两条是标准做法，属我们的推断。

## 正例反例

正例：`<img src="chart.png" width="1200" height="630" alt="季度增长">` 配 `img { max-width: 100%; height: auto }`——弱网下先出同比例空框，图到了填进去，文字不动。
反例：`<img src="hero.jpg" alt="团队合影">` 只有 `max-width: 100%`：图下载完的瞬间整页下移，用户要点的那行链接滑走。

## 证据与边界

> "`<img>` needs explicit `width` and `height` (prevents CLS)" —— command.md / Images

边界：原文只这一句——写显式宽高可防 CLS；没给宽高比写法，没提 `aspect-ratio`，也没区分首屏与屏外图（相邻两条讲 lazy 加载与优先加载，与本条无关）。原文是祈使句，无 MUST/SHOULD 分级；按约束收，是因为后果可测。本条只管「图片没有尺寸信息」这一种跳动：字体造成的见 `TYPO-11`，动画中的重排见 `MOTION-16`，窄视口重排见 `WCAG-04`。改成 `background-image` 也能不跳，但背景图不占文档流，是绕开而非解决。
