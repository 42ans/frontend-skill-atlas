---
id: SOC-06
type: rule
stance: constraint
title: 显示出来的数字都会变成绩分
summary: 一旦显示，任何数字都会变成可比的分
domain: component
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.241 / Ch.6 Would You Buy a Used Car from This Person?"
    relation: quote
    note: 任何被追踪并显示的数字都会变成绩分
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

任何被追踪并显示出来的数字都会变成绩分——不管是点赞数、浏览量还是等级分。

## 为什么

原书点了人名：Amazon 的「头号评论者」为保住排行每天写七本书的评论，数量上去、价值下来。数字改变的是动机，不只是呈现；有人会去钻系统的空子，拿数字奖励换掉服务的本意。

## 体征

头像下面挂着「声望 4820」和在榜名次；于是出现互赞小圈子、为冲榜发的灌水帖，以及反复小改旧帖把自己顶回首页。

## 修复

只显示能解释后果的数字——回复数、被收藏数，它们指向内容本身；把「贡献分」「名次」这类人与人可比的数值从公开界面撤掉，或改成不可比的标签。真要保留某个人气数字，就别同时提供任何基于它的排序。

## 正例反例

正例：楼脚写「这条回复被三人收藏」，点开能看是谁收藏的。
反例：每个昵称下挂声望值和本周排名，前十名上首页。

## 证据与边界

> "any number you track and display, any metric, becomes a score" —— p.241

边界：书不是说不能有数字，而是说显示即激励。竞争本身就是目的的社区（游戏、竞猜）另当别论，p.234 给了积分在那类社区的位置；后台报表不在这条范围内。
