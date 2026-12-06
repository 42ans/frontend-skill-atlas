---
id: RU-ST-01
type: principle
stance: suggestion
title: 先做一个功能，不先做外壳
summary: 上来就设计整个应用的外壳，最容易受挫卡住
domain: layout
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.8 / Ch.1 Starting from Scratch"
    relation: quote
    note: 原书说先「设计整个应用」最容易受挫卡住
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
做新设计时，最容易让自己受挫、卡住的做法，就是一上来试图「设计整个应用」。

## 为什么
原书的理由是：一个应用其实是一堆功能的集合；在你设计出几个功能之前，根本没有足够的信息去决定导航该怎么工作（p.8）。

## 体征
LLM 的输出常见这样：第一屏就是居中大标题 + 一句口号 + 三个图标卡片 + 顶部导航 + 页脚，没有任何一条真实流程；导航写着 Dashboard / Reports / Settings，页面里却没有对应的数据和操作；三张卡片上是「快速」「安全」「可扩展」这类形容词，而不是一条能操作的流程。

## 修复
先只做一条功能：把这条流程需要的字段和按钮列出来，排成一屏。原书举的例子是订机票的搜索（p.9）：出发地、目的地、出发日期、返程日期、搜索按钮。**这一版可以先不搭导航和页脚**——原书说一上来从导航条开始，是最容易卡住的地方。等做出几个功能、有了可依据的信息，再决定外壳。

## 正例反例
正例：第一屏就是搜索表单，五个字段加一个按钮，没有导航也没有页脚。
反例：第一屏是居中 hero、三个图标卡片、顶部导航加页脚，没有一个能点的控件。

## 证据与边界
> "The easiest way to find yourself frustrated and stuck when working on a new design is to start by trying to “design the app.”" —— p.8

原书针对的是新应用、新功能的起始阶段，不是永远不画外壳：原书说设计完几个功能之后才有信息决定导航怎么工作，那时画外壳是对的。已有产品的局部改版（只改设置页、只改结算流程）里外壳本来就在，这条不适用。
