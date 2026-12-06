---
id: IDP-24
type: rule
stance: constraint
title: 标题级别按结构定，不按视觉重要性
summary: 嫌字大就用 h3 顶替 h2，等于跳过一级
domain: a11y
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.79 / A Blog Post"
    relation: quote
    note: 按自以为的重要性选标题级别会跳级、破坏结构
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
标题级别应由内容在大纲中的层级决定，不能按自己觉得这一段重不重要来挑；跳级会同时欺骗视觉与非视觉读者。

## 为什么
原书说这是很多开发者会犯的错：为了把字号改小，用 h3 顶替 h2，结果破坏被感知的结构——有一级被跳过了，视觉读者和非视觉读者都被误导（p.79）。

## 体征
文章里 h1 之后直接出现 h3；某个区块因为「看起来次要」被标成 h4，而它在结构上属于二级；读屏按标题跳读时层级忽深忽浅，视觉上看到的字号顺序也与大纲对不上。

## 修复
先把大纲写出来（h1 → h2 → h3），再给每一级配字号；想让某级看起来小，就改 CSS，不要改标签。作者另说，多数情况下 h2 就该在视觉上像 h2（p.80），把视觉层级和结构层级拆成两套会割裂两类读者。

## 正例反例
正例：h1 后面是 h2，觉得太大就用 CSS 调小字号。
反例：`<h1>…</h1><h3>…</h3>`，只因为作者觉得那一节不重要。

## 证据与边界
> "they choose a heading element which they believe best fits the perceived importance of the section it represents" —— p.79
> "This deceives both visual and non-visual readers because it breaks the perceived structure" —— p.79

边界：原书说的是层级关系（p.79）。一个页面可以有多个并列的 h2，也可以没有 h3；视觉字号与标题级别不必一一对应，但跳过级别是错的——这一点作者说得很明确。
