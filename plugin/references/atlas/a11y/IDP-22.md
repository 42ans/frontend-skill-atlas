---
id: IDP-22
type: rule
stance: constraint
title: 链接里的图片，alt 写去向
summary: logo 的 alt 写成「公司标志」，读屏不知道点了去哪
domain: a11y
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.143 / Navigation Regions"
    relation: quote
    note: 图片是链接内容时，alt 描述链接目的而非图片性质
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
当图片是链接的唯一内容时，alt 应描述链接的去向或用途，而不是图片本身是什么。

## 为什么
原书说 alt 要描述链接的目的、不是图片的性质：「My Project logo」不合格，「My Project home」或单纯「Home」都可以（p.143）。这样读屏念链接时给出的是目的地，而不是又描述一遍画面。

## 体征
`<a href="/"><img src="logo.svg" alt="公司标志"></a>`：读屏念「公司标志，链接」，用户不知道会去哪；或者 alt 为空，链接在可访问树里完全没有名字，只能念「链接」。

## 修复
把 alt 改写成目的地：首页 logo 写 `alt="首页"` 或「某某 首页」；商品图链接写商品名；指向外部页面的图标链接写目标站点名。纯图标按钮同理，见 `IDP-05`。

## 正例反例
正例：`<a href="/"><img src="logo.svg" alt="首页"></a>`。
反例：`<a href="/"><img src="logo.svg" alt="logo"></a>`。

## 证据与边界
> "the alternative text (alt value) should describe the purpose of the link, not the nature of the image." —— p.143

边界：这条针对「图片就是链接内容」的情况（p.143）。图片旁边已有等价文字链接时，图片可能是装饰性的，alt 应为空——原书在 p.201 处理评分星标就是这么做的。图片不是链接内容时，alt 按图片自身承载的信息写。
