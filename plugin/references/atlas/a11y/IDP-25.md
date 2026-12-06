---
id: IDP-25
type: rule
stance: constraint
title: 文章以标题开头，不以日期开头
summary: 日期排在标题前，按标题跳读的人会漏掉它
domain: a11y
scope: [web]
platform: web
severity: P2
detect: scanner
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.77 / A Blog Post"
    relation: quote
    note: 文章开头应是标题，日期排在标题前会被跳过
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
文章不应以发布日期开头，而应以标题开头。

## 为什么
原书说按标题跳读的用户（读屏的 h 键）会被直接带到标题，日期若排在前面就被静默跳过了（p.77）。作者还提醒：这种结构通常不会让自动化检测工具报错，但那不代表第二种结构不更好。

## 体征
`<main>` 里先是一行「发布于 2024-01-01」，然后才是 h1；读屏用户按 h 键跳到标题时完全没听到日期；视觉上看着挺自然，因为日期字号小、位置靠边。

## 修复
把 h1 放在文章内容最前面，日期、作者等元信息放到 h1 之后；元信息用 `<time datetime="…">` 这类语义元素承载，而不是先铺一行 div。

## 正例反例
正例：`<main><h1>标题</h1><p>发布于 <time datetime="2024-01-01">2024 年 1 月 1 日</time></p>…</main>`。
反例：日期 div 排在 h1 之前。

## 证据与边界
> "it is therefore important not to open an article with its publish date, but with its heading" —— p.77

边界：原书针对的是博客文章（p.77）。列表页和卡片里，标题前面出现图片或分类标签不属于这条。自动化工具不报错不代表结构没问题——作者专门强调了这一点。
