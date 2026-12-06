---
id: SOC-07
type: rule
stance: constraint
title: 开站只开三个话题
summary: 新社区先给一个主话题加置顶欢迎帖
domain: component
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.514 / Ch.15 Good Cop, Bad Cop"
    relation: quote
    note: 起步只开主话题、置顶欢迎帖与帮助帖
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

新讨论区起步只开一个主话题、一个置顶欢迎帖，必要时再加一个帮助帖，其余等有人明确要了再分。

## 为什么

原书把「先搭满空版块」叫作 Potemkin Village：空壳把早期仅有的对话摊薄到各个格子里，谁也看不见谁；所有人先待在同一个空间里，人数才不会被稀释。

## 体征

首页列着一排板块，多数零帖或只有一帖；新用户第一屏全是「暂无主题」；同一批人散在几个相近板块里各说各的。

## 修复

上线时只留一个主话题加一个置顶欢迎帖；新板块只在收到连续请求时从主话题里分出去，分的时候把相关旧帖一起搬过去，别让新板块开局就是空的。

## 正例反例

正例：首页只有一个「综合讨论」和一个置顶「先读我」，所有新帖在同一屏里滚动。
反例：按产品线预建八个板块，其中六个全年零帖。

## 证据与边界

> "Create one main topic, a pinned (permanently on top) welcome topic, and perhaps a separate help topic, but nothing else" —— p.514

边界：这是起步规则，不是永久限制——书紧接着说要等到有人「begging for a subtopic」再 fork 原话题。已有存量的社区改造不适用，书也没有讨论迁移既有板块的办法。
