---
id: SOC-21
type: principle
stance: suggestion
title: 在场自动公开就要给隐身模式
summary: 默认露在线状态，就得能选不露
domain: component
scope: [web]
platform: web
detect: scanner
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.198 / Ch.5 Here We Are Now"
    relation: quote
    note: 自动暴露在场信息时建议给隐身模式
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

默认自动公开在场信息，会让只想对部分人可见的用户难受；原书因此建议提供隐身模式——以「隐身」登录，不自动暴露自己。

## 为什么

原书说一个太透明、太诚实的自动系统会把人放进尴尬处境，比如只想对部分联系人可见的时候。它给的是「useful」而不是「必须」：这是为特定情境准备的出口，不是默认姿势。

## 体征

登录即显示在线，没有关闭入口；用户为了不被看见，只好不登录、常年挂着离开，或者开小号。

## 修复

在场设置给三档：所有人可见、隐身、只对部分人可见；隐身时仍能正常收发消息；移动端在首屏就能切换，不必翻进设置深处。

## 正例反例

正例：状态菜单里有「隐身」，选了之后头像不再显示在线点，消息照常收。
反例：只有在线与离开两档，由系统自动切，用户无法选择不被看见。

## 证据与边界

> "provide a stealth mode—the ability to sign in as “Invisible” and hence not reveal oneself automatically" —— p.198

边界：原文是「you might find it useful」，不是无条件必须；以实时协作为核心的产品，全员可见在线是产品前提。隐身会削弱「谁在」这个信号，这是取舍，不是纯增益。
