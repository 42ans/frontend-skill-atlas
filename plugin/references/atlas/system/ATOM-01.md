---
id: ATOM-01
type: rule
stance: constraint
title: 改动先算系统影响面
summary: 应用里发现的问题，先算它影响整个系统还是只影响一块
domain: system
scope: []
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: atomic-design
    loc: "p.129 / Ch.5 Maintaining Design Systems"
    relation: quote
    note: 系统优先思维逼人退一步看整体
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
问题通常在应用层被发现，但动手前必须先退一步算清这次改动对整个设计系统的影响，再决定是改系统里的模式，还是只改这一页。

## 为什么
原书把这层「系统优先」的思路说成一道有意加上的摩擦，而且是友善的摩擦：它逼人考虑改进、客户请求、新功能和迭代如何作用于整个生态，而不是只作用于其中一小块。只改发现的那一处，同类问题会在别处重演。

## 体征
同一个自定义下拉在三个页面各有一份实现；某页把它换成浏览器原生下拉解决了性能问题，另外两页照旧。或者同一个按钮在四处各有一份样式副本，改一次颜色要动四个文件。

## 修复
改之前先列出这个组件还被哪些页面、哪些产品用到，再决定动系统还是动这一页。决定只改这一页时，在记录里写明为什么这次不上升到系统层。

## 正例反例
正例：发现自定义下拉在详情页表现差，先查全站还有几处在用它，然后改系统里的下拉模式。
反例：在详情页删掉自定义下拉就收工，其余页面继续带着同一个问题上线。

## 证据与边界
> "consider how any improvements, client requests, feature additions, and iterations affect the overall system" —— p.129

边界：原书说的是「退一步考虑」，加这道摩擦是为了让改进被整个生态共享，不是禁止局部修改。线上事故的临时热修照做，只是事后要回到系统层补齐。原书用电商下拉举例，规则本身不绑定那个例子。
