---
id: UNDO-09
type: pattern
stance: suggestion
title: 操作历史跨会话留着
summary: 让人能回看一周前做过什么
domain: component
scope: [web]
platform: any
detect: judgment
source_tier: book
conflicts: [UNDO-08]
evidence:
  - ref: designing-interfaces
    loc: "p.304 / Ch.6 Doing Things: Actions and Commands"
    relation: quote
    note: 有条件就把历史记录跨会话保留
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
有条件时把操作历史跨会话保留，让用户能回看一周前甚至更早做过什么。

## 为什么
DI 说人记不住自己做过什么、计算机擅长准确记录步骤，该把这件便宜事用起来：历史能帮用户重复某个忘了的命令、回忆动作顺序、把一次操作套到别的对象上，也方便留日志。

## 体征
刷新页面历史就空了；用户想确认「昨天那批状态是谁改的、改了几条」，只能去翻工单或问同事。

## 修复
历史写到服务端（或本地持久化），字段至少含时间、动作、对象、操作者；入口放「活动/历史」面板，默认不占主舞台（DI 说这个显示多数时候是配角）；可撤销的操作才记入历史，与撤销栈共用同一份数据、两种视图。

## 正例反例
正例：历史面板列出最近的动作，可按对象筛选、可点开看细节。
反例：一刷新，历史清空，只剩撤销栈里的最后几步。

## 证据与边界
> "If you can, keep track of the history across sessions" —— p.304

边界："If you can" 是明确限定：DI 说历史显示在许多软件里应是可选的配角，跨会话保存还涉及保留期、隐私与多租户，原书未讨论。与 UNDO-08 目的不同：AF4 要撤销缓冲跟着文档走（为了还能改回来），DI 要可见历史跨会话（为了回看与复用）；两者都要越过「保存/会话」这条线，但一个为回退、一个为回忆。
