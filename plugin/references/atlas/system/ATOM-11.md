---
id: ATOM-11
type: rule
stance: constraint
title: 组件条目要写组成与用处
summary: 每个组件都要能回答：由什么组成，在哪些页面被用到
domain: system
scope: [web]
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: atomic-design
    loc: "p.30 / Ch.1 Designing Systems"
    relation: quote
    note: 多数模式库不说明组件何时何地怎么用
  - ref: atomic-design
    loc: "p.75 / Ch.3 Tools of the Trade"
    relation: quote
    note: 有上下文才知道改动会影响哪些地方
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
系统里每个组件的条目都要能回答两件事：它由哪些模式组成，以及它在哪些页面、哪些应用里被使用。

## 为什么
原书批评市面上的模式库大多不说明组件何时、如何、被用在哪里；没有这层上下文，开发就不知道一个模式有多全局，改动时也不知道哪些页面要重新走查、QA 与测试。反过来，有这层信息，改一个模式就能立刻列出要重测的模板。

## 体征
想改一个卡片，只能在代码里全局搜索类名猜影响面；「这个高亮块挺好看，但它在哪用？」——库里答不上来；改完组件后靠线上报错才知道漏了哪个页面。

## 修复
在组件条目上记组成与使用位置：由哪些子模式拼成、被哪些模板引用。自动生成最好，手工维护也比没有强；每次改动前先看这份清单再定回归范围。

## 正例反例
正例：卡片条目下写着「由图片、标题、摘要组成，用于首页、专题页、搜索结果」。
反例：库里只有截图和代码，没有一处写它在哪用。

## 证据与边界
> "most pattern libraries out in the wild don't provide any hints as to when, how, and where their components get used" —— p.30

> "Providing contextual information, like which patterns make up a particular component, as well as where that component is used." —— p.75

边界：原书讲的是模式库应当具备的上下文能力，并以当时工具的 lineage 功能为例；这里写成条目要求，但靠工具自动生成还是人工登记，原书没规定。只有一两个产品的团队，一张人工清单就够。
