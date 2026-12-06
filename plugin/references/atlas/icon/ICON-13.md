---
id: ICON-13
type: principle
stance: suggestion
title: 导航只给关键项配图标
summary: 先只给最重要的一项配图标，再看是否推广
domain: icon
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.35 / Ch.2 Everything in moderation"
    relation: quote
    note: 先试最重要的一项，不必每项都配
  - ref: the-icon-handbook
    loc: "p.54 / Ch.4 The brief"
    relation: quote
    note: 未必值得为每个导航项造图标
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
导航要加图标时，先只给最重要的那一项配（如购物车或搜索），而不是每项都配；条款、法律文档这类项通常不值得单独画图标。

## 为什么
原书建议先拿最重要的一项试，看效果再决定要不要推广；并说为每个导航项都造图标可能不值得，例如服务条款与其他法律文档链接（p.35、p.54）。

## 体征
一级导航六项各配一个图标，图标之间没有语义差别，扫读反而更乱；或者页脚每个链接都挂一个抽象小图标。

## 修复
留一到两个关键项带图标，其余只留文字；确实要全配时，先按 ICON-12 把每个图标去掉一次，看哪些是多余的。

## 正例反例
正例：导航只有购物车带图标，其余纯文字，视线先落在购物车上。
反例：六项导航六个同风格图标，用户仍然在读文字。

## 证据与边界
> "try it with just the most important one, such as the shop or shopping basket" —— p.35
> "It may not be worthwhile creating an icon for every navigation item" —— p.54

边界：原书说的是「先试一项」和「可能不值得」，不是禁令。图标做不大、又与各标签等距而不贴着所属标签时，原书说还不如完全不加（p.22）。
