---
id: SOC-20
type: rule
stance: constraint
title: 公开群要留一块给非成员看
summary: 公开群在搜索里可见，内容露一点
domain: component
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.493 / One of Us, One of Us"
    relation: quote
    note: 公开群进搜索，且留最少量的公开内容
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

公开群应出现在搜索结果里，并开放一部分内容给非成员看，以促成加入。

## 为什么

原书把公开群的可发现性与「最少量的可见内容」写在一起，作用是促成加入：外人先看到里面在聊什么，才有加入的判断依据，光有群名和人数不够。

## 体征

搜到群名，点进去只有「加入后可查看内容」；或者公开群根本不进搜索索引，只能靠别人发链接。

## 修复

公开群详情页给成员数、最近几条公开帖、置顶规则；其余内容加入后解锁，列表里用锁标把两部分分开。

## 正例反例

正例：群页显示「最近讨论」三条公开帖，下面是「加入后可看全部」。
反例：点进公开群只有一张封面图和「申请加入」按钮。

## 证据与边界

> "Public groups should show up in search results and have a minimum amount of content that is viewable by the public" —— p.493

边界：书说的是公开群；私密群相反，连存在都可以不公开。公开多少由群主定，但一点都看不到，等于把公开群做成了私密群。
