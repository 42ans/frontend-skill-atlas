---
id: CLR-06
type: technique
stance: suggestion
title: 段落内链接靠与正文的对比被认出
summary: 段内链接要能认出，靠的是链接文字与正文文字的对比
domain: color
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: accessibility-for-everyone
    loc: "p.57 / 链接靠与正文的对比被认出"
    relation: quote
    note: 要在一段文字里认出链接，关键是链接文字与正文文字之间的对比
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

正文里的链接要能被认出，靠的是链接文字与正文文字的对比。

## 为什么

作者的理由是比较对象：读者是在连续文字里找链接，参照的是旁边的正文，而不是背后的底色。所以只把链接调得和背景有差别，还不够。

## 体征

- 链接只比正文深一点点，扫读整段时看不见哪里可点。
- 链接只在 hover 变色，静止状态与正文同色。
- 链接靠背景高亮被认出，底色或主题一换就完全失效。

## 修复

给链接单独定一个与正文明显不同的色值，色相或明度差都行，别用“正文色加深一点”的微调；同时保留下划线这类非颜色线索。

## 正例反例

正例：正文 `#333`、链接 `#0b5fff` 并带下划线。
反例：正文 `#333`、链接 `#2f2f2f`，只有鼠标移上去才变蓝。

## 证据与边界

> "The contrast between link text and regular text is the key consideration." —— p.57

边界：讲段内行内链接，不是导航或按钮；颜色之外还需要下划线等非颜色线索，才不依赖色觉。
