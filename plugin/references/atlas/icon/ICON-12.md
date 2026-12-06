---
id: ICON-12
type: principle
stance: constraint
title: 先移除，再判断要不要图标
summary: 判断图标该不该留，第一步是去掉它
domain: icon
scope: [web]
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.35 / Ch.2 Everything in moderation"
    relation: quote
    note: 判断图标是否必要的第一步是去掉它
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
判断一个图标该不该留，第一步永远是把它去掉，看界面在没它时是否照样成立；只有确实强化内容或界面的图标才值得存在。

## 为什么
原书说图标用途虽广，但不是所有场合都合适，很容易用过头；去掉之后仍然成立的图标，就是在占位置（p.35）。

## 体征
每个标题、每条列表项、每个按钮都配了图标；把图标层关掉，界面的功能和可读性没有任何变化。

## 修复
逐个图标做减法：先隐藏它做对比；没有它时信息照样清楚、操作照样找得到的，删掉；留下来的要能说清它强化了什么。

## 正例反例
正例：导航里只有购物车一项带图标，其余靠文字。
反例：每个区块标题前都有一个装饰图标，去掉后毫无差别。

## 证据与边界
> "the first step is always to remove it and see if it works well enough without it" —— p.35

边界：原书给的是判断步骤，不是「图标无用」；需要跨语言或一眼扫读的场合（搜索、下载、状态）正是图标该留的地方。平台规范要求配图标的位置也不适用。
