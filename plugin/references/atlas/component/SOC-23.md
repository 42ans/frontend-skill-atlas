---
id: SOC-23
type: principle
stance: suggestion
title: 社区内排名通常是坏主意
summary: 把成员排成榜，通常适得其反
domain: component
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.242 / Ch.6 Would You Buy a Used Car from This Person?"
    relation: quote
    note: 让成员互相竞争排名通常是坏主意
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

把社区成员排名并互相比较，多半会带来反效果，是一类通常应当避开的做法。

## 为什么

原书摊开了排行榜的诱惑（比较、激励、参与度）与实际结果的落差，并指出榜单往往只奖励好测的量，而好测的量常常说明不了什么是好——数得清的重复动作，恰恰不是质量。

## 体征

首页挂着「本周活跃榜」，于是出现刷帖、互刷，以及为保名次写的无价值内容；被挤出榜单的人干脆不来了。

## 修复

需要认可时，改用不可比的标识（「本周精选回答者」）而不是名次；确要做榜，给总榜与近期榜两个视图，并允许只看自己与好友的相对位置。

## 正例反例

正例：侧栏写「本周三位成员的回答被采纳」，不排序、不编号。
反例：首页「贡献榜」，前三名高亮，末尾写「继续努力」。

## 证据与边界

> "ranking the members of your community—and pitting them one-against-the-other in a competitive fashion—is typically a bad idea" —— p.242

边界：原文是 typically（通常），并且承认排行榜在竞争本身就是目的的语境里表现不错（p.234 对积分的限定）。它反对的是把成员当成被比较的对象，不是反对一切统计。
