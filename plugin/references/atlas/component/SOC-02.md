---
id: SOC-02
type: rule
stance: constraint
title: 资料逐字段设可见范围
summary: 每一项资料由用户决定谁能看到
domain: component
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.143 / Ch.4 Where's the Rest of Me?"
    relation: quote
    note: 资料页每项由用户定谁可见
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

资料里的每一项都由用户自己决定谁可见——所有人、仅成员还是仅自己，而不是整页只有公开一种状态。

## 为什么

原书把「谁看得到我哪一项」当资料页的基本控制，并直接给了后果判断：某项设成所有人可见，就要准备好收到大量假数据（同页）。

## 体征

资料页只有一个「公开我的资料」总开关，生日、城市、真实姓名同进同出；用户为了不暴露其中一项，只好把整页清空，社区里全是没有资料的空白头像。

## 修复

给每个字段配一个可见范围选择器，默认取最窄一档；页面上提供「他人看到的样子」预览；不得不强制公开的字段要写明「所有人可见」，不要默默公开。

## 正例反例

正例：生日一行右侧是下拉框——所有人、仅成员、仅自己，选「仅自己」后他人视图里整行消失。
反例：一个「公开资料」勾选框，勾上就把生日、城市、真名一起公开。

## 证据与边界

> "Let your users decide who sees what parts of their profiles" —— p.143

边界：书没有规定档位数量，也没有说默认必须最窄；p.143 同页的提醒是反过来的——强制公开的字段会招来假数据。企业目录里由人事系统提供的字段不适用本条。
