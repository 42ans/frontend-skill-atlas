---
id: SOC-05
type: rule
stance: constraint
title: 每条内容身边都有举报入口
summary: 帖子与回复都要能一键交给版主
domain: component
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.390 / Ch.11 Watson, Come Quick! / Forum"
    relation: quote
    note: 内容旁要有举报通道
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

用户生成的内容旁必须有举报通道，把不当内容交到版主或站点负责人手上。

## 为什么

原书把举报当作审核的常规设施，与算法和行为的滥用信号互补——它要的是一条用户能主动上报的标准路径，而不是只有后台的风控。

## 体征

只有主帖底部有「举报」，回复没有；或者全站唯一的举报入口是页脚一个邮箱，让成员自己写信说是哪一条。

## 修复

在每条帖子、每条回复的溢出菜单里放「举报」；点开就地展开类别选择，提交后回到原帖；菜单里同时给「不感兴趣」，把「举报违规」和「不想看」分开。

## 正例反例

正例：每条回复右上角的「⋯」里有「举报」，点开是内联表单，选完类别即完成。
反例：全站只有一个页脚「联系我们」，举报靠发邮件描述。

## 证据与边界

> "Provide a mechanism for users to report (or “flag”) abuse or inappropriate posts to the moderator or site owner" —— p.390

边界：书对密度另有要求——逐条可用但不铺满屏幕（p.525），所以入口放菜单而不是每条挂一串链接。没有版主、只靠自动过滤的社区，仍需要一个人工兜底入口。
