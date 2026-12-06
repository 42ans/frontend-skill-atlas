---
id: DATA-17
type: principle
stance: suggestion
title: 颜色少用才有效
summary: 被上色的元素越多，越没有东西能跳出来
domain: color
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.134 / Highlighting"
    relation: quote
    note: 颜色是被稀释的资源：上色面积越大，每处颜色的信号越弱
  - ref: storytelling-with-data
    loc: "p.134"
    relation: quote
    note: 每个排名配一个彩虹色：什么都不同，也就什么都不突出
  - ref: storytelling-with-data
    loc: "p.163"
    relation: quote
    note: 先定要强调什么，再只在该处上色
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

颜色要起作用，就得少用：一屏里被上色的元素越多，越没有东西能跳出来。

## 为什么

原话是硬条件（must be used sparingly），不是偏好。同页的反面例子是「每个排名配一个彩虹色」——结果是「什么都不同，也就什么都不突出」。

## 体征

每个区块都有彩色标题、彩色图标、彩色标签、彩色按钮；视线扫下去找不到落点；把截图转成灰度看，重要程度和实际层级对不上。

## 修复

先定这一屏最该被看见的一处，只在那里上色，其余压成灰阶；宁可多撤一处颜色，不要多加一处。品牌色同理：留一两个当线索，别铺满。

## 正例反例

正例：整屏灰阶 + 一个强调色，只用在主操作与当前状态上。
反例：六张卡片六种底色，每张都在喊，结果谁也没被听见。

## 证据与边界

> "For color to be effective, it must be used sparingly." —— p.134
> "Everything was different, which meant that nothing stood out." —— p.134
> "we should think about what we want to highlight to our audience and only use color there" —— p.163

边界：本来以情绪为目标的设计（活动页、游戏化、儿童产品）不受此限，那里的颜色是做氛围的，不是做信号的。库内与 DATA-DSN-11 同源，按一条取用即可。
