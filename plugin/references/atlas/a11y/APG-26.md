---
id: APG-26
type: rule
stance: constraint
title: 同类地标要分别命名
summary: 三个「导航」地标，地标列表里挑不出哪个是哪个
domain: a11y
scope: [web]
platform: web
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "General Principles of Landmark Design › Step 3: Label areas"
    relation: quote
    note: 同一地标角色用多次时，每个实例都要有唯一标签
    clause: "APG — General Principles of Landmark Design › Step 3: Label areas"
    url: "https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

同一种地标在一页里出现多次时，每个实例都要有各自不同的标签。

## 为什么

地标会被读屏聚成一个跳转列表，列表里只剩标签（机制推断：页面上的位置关系在这个列表里不见了）。两行「导航」并排，用户只能挨个跳进去试；命名的意义就在于能凭标签径直跳到那一个。

## 体征

- 页头、侧栏、页脚各有一个 `<nav>`，都没命名，读屏的地标列表里三行「导航」。
- 两个 `<nav>` 只给了一个 `aria-label`，另一个还是默认名。
- 页面上两个 `<aside>` 都不带标签，区域列表里两行「补充信息」。

## 修复

给每个实例一个指向内容的短标签：`<nav aria-label="主导航">`、`<nav aria-label="页脚导航">`，标签只写这块区域装什么。

## 正例反例

正例：页头 `<nav aria-label="站点">`，侧栏 `<nav aria-label="本文目录">`。
反例：两个 `<nav>` 都不带标签，或都写 `aria-label="导航"`。

## 证据与边界

> "If a specific landmark role is used more than once on a page, provide each instance of that landmark with a unique label." —— APG — General Principles of Landmark Design › Step 3: Label areas

边界：引文只说「用多次就要唯一标签」，没说标签该多长，也没说标签里不能含角色名（那是 APG-22）。同一页还给了个例外：两个 navigation 的链接集合完全相同时，该用同一个标签而不是强行区分——所以「唯一」是有前提的，先看它们是不是同一组链接（这句是同一小节里的另一句，本批未单独立条）。与 IDP-13 相邻：IDP-13 管地标里该放链接列表，本条管多个同类地标怎么命名。
