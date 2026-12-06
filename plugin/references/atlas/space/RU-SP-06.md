---
id: RU-SP-06
type: rule
stance: constraint
title: 尺寸只从一张事先定好的值表里取
summary: 预先定一组值，之后每次取尺寸都从表里选
domain: space
scope: [web]
platform: any
severity: P2
detect: scanner
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.70 / Ch.3 Layout and Spacing"
    relation: quote
    note: 原书要求把取值限制在预先定好的集合里
  - ref: refactoring-ui
    loc: "p.30"
    relation: quote
    note: 挑尺寸时把候选值两侧的相邻档拿来对比
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
应把尺寸限制在一组事先定义好的值里，而不是每次需要时去挑任意值。

## 为什么
原书说：逐像素试任意值，最轻也会大幅拖慢速度，最坏会做出难看又不一致的设计（p.70）。

## 体征
代码里同时出现 13px、17px、22px、27px 的 padding 和 margin；同类组件在不同页面间距不同；每加一个区块都要重新判断「这次给多少合适」。

## 修复
先把这张表写下来（一列间距、一列尺寸），之后所有 padding / margin / gap / width 只能从表里取；表里没有的，用相邻档替代，不新增值。可以写成一条检查：收集所有间距声明，凡不在 token 集合里的值即报出。

## 正例反例
正例：全站 padding 只用 4 / 8 / 16 / 24 / 32。
反例：每个页面按感觉写 14px、18px、22px。

## 证据与边界
> "limit yourself to a constrained set of values, defined in advance" —— p.70
> "Then try the values on either side (12px and 24px) for comparison." —— p.30

原书不要求第一天就把所有系统定义完：p.32 说重点是「遇到决策时用系统的方式处理」，而不是提前穷举。所以这条约束的是取值的来源，不是建设系统的排期。一次性、不会再复用的尺寸（如某张插图的容器）不必强行入表。

另见 refactoring-ui p.30：从表里取值也要拿相邻两档对比着挑，确认这一档确实比邻档合适。
