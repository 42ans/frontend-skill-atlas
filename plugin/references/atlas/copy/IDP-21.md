---
id: IDP-21
type: rule
stance: constraint
title: 链接文字要能脱离上下文读
summary: 全站链接都叫「了解更多」，读屏列表里全是它
domain: copy
scope: [web]
platform: web
severity: P0
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.94 / A Blog Post"
    relation: quote
    note: 脱离上下文的链接标签毫无意义
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
每个链接的文字应当在脱离上下文后仍然说明它指向哪里——读屏会把链接单独聚成列表，只说「了解更多」「Buy Now」等于没有标签。

## 为什么
原书说这类链接单独拿出来时标签完全没有意义，即使按顺序读成「a link lot link of link」也提供不了任何信息（p.94）。对商品列表里重复的「Buy Now」，作者的办法是在链接内放一段视觉隐藏的商品名（p.212）。

## 体征
商品列表每张卡片都是 `<a>Buy Now</a>`；读屏的链接列表里躺着五个一模一样的「Buy Now」；正文里「点击这里」「了解更多」满天飞，脱离句子后不知道会去哪。

## 修复
让链接文字本身说明目的地：写成「查看《…》」，或把作品名、功能名放进链接。必须保持短文案的地方（卡片按钮），在链接内加 `.visually-hidden` 的限定词（p.212），例如把商品名藏进「Buy Now」中间。

## 正例反例
正例：`<a href="…">Buy <span class="visually-hidden">Naked Man In Garage Forecourt</span> Now</a>`（书里的写法）。
反例：五个并列的 `<a href="…">Buy Now</a>`。

## 证据与边界
> "each link has an entirely meaningless label when taken out of context" —— p.94
> "we should remedy this with some visually hidden text, placed within the link" —— p.212

边界：原书针对的是正文引用链接（p.94）和商品列表里重复的按钮（p.212）。导航里每个链接本来就有唯一文字，不需要额外限定。视觉隐藏的文字会被读屏念出，所以不要往里面塞只有视觉用户才需要的信息。
