---
id: WEB-02
type: rule
stance: constraint
title: 有粘性页头时，锚点目标要留出滚动偏移
summary: 浏览器把标题滚到视口顶端，页头浮在上面就把它压住了
domain: layout
scope: [web]
platform: web
severity: P2
detect: scanner
source_tier: wheel
evidence:
  - ref: web-interface-guidelines
    loc: "README.md / Anchored headings"
    relation: quote
    clause: "scroll-margin-top for headers"
    url: "https://github.com/vercel-labs/web-interface-guidelines"
    note: 章节标题要设 scroll-margin-top，链接跳过去才不被页头盖住
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

页面用锚点（`#section`）跳到某一节时，如果顶部有固定或粘性页头，要给目标标题设 `scroll-margin-top`。不设，跳过去标题就在页头底下——用户看到的是一节正文的中段，不知道自己在哪。

## 为什么

锚点跳转把目标元素的**顶边**对齐到视口顶边。粘性页头是浮在文档流之上的另一层，它不会给这个对齐让位。于是「对齐到顶部」和「顶部被页头占据」同时成立，标题正好落在被遮住的那一条里。页头越高越明显。

## 体征

点目录里任一项，落地后标题看不见，只看到正文；跳转位置总比标题低一截；在移动端（页头更高）比桌面端更严重；用 `scroll-behavior: smooth` 之后依旧如此，因为偏移不是动画问题。

## 修复

给会被锚定的标题加偏移：`h2, h3 { scroll-margin-top: 5rem; }`，取值不小于页头高度加一点余量（**值是我们的推断**：原文没给数值，页头高度各家不同）。用 `element.scrollIntoView()` 做平滑滚动时同样吃这个值，不需要另算偏移。

## 正例反例

正例：粘性页头 64px，标题 `scroll-margin-top: 80px`，从目录点进去标题完整可见，上方留一指宽的呼吸。
反例：页面 sticky header 而标题没有任何 `scroll-margin-top`，点导航后标题被压掉一半，正文第一行紧贴页头。

## 证据与边界

> "Set `scroll-margin-top` for headers when linking to sections." —— README.md / Anchored headings

边界：原文只说了「为章节标题设置 `scroll-margin-top`」，没给数值，也没区分固定页头与粘性页头——数值该按各站页头高度定，所以这条不写死 px。页头不存在、或锚点落在不需要标题的整块区域时，本条不适用。相关但不同的一件事是「焦点被粘性元素遮挡」，那属于焦点可见性，见 `WCAG-04`；本条只管滚动落点。
