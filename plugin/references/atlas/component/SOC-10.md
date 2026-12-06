---
id: SOC-10
type: rule
stance: constraint
title: 低分评论默认折叠
summary: 低于阈值的回复收起，但仍可展开
domain: component
scope: [web]
platform: web
severity: P1
detect: render
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.523 / Ch.15 Good Cop, Bad Cop"
    relation: quote
    note: 只有过阈值的评论自动展开
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

低于评分阈值的回复在讨论串里默认不展开，但读者仍能手动展开，或调整阈值。

## 为什么

原书把投票直接接到排序与展示上，理由是社区的集体判断能帮着筛出最好的贡献。折叠把「筛」和「删」分开：差内容还在，只是不占位置。

## 体征

争议串里最刺眼的回复永远排在最上面、占满整屏；或者反过来，一被踩就直接删掉，读者只看到「该评论已删除」的空洞，还要追问「楼上说了什么」。

## 修复

每条回复给一个可折叠容器，低于阈值时收成一行「这条回复被折叠 · 展开」；阈值放进阅读设置，允许读者关掉折叠；排序仍按分数，但别把折叠线藏成不可见。

## 正例反例

正例：讨论串中段一条灰条「三条回复被折叠」，点开能读全文。
反例：负分回复被删除，只剩一句「楼上说了什么」。

## 证据与边界

> "only comments above a rating threshold are displayed automatically in the thread" —— p.523

边界：前提是已经有投票或评分机制——没有投票信号的社区要先解决排序信号，不能直接照抄折叠。折叠不是审查手段：被折叠的内容仍可读，跟删帖的区别就在于留不留痕。
