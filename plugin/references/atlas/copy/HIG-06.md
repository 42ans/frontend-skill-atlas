---
id: HIG-06
type: rule
stance: suggestion
title: 空白页必须给下一步
summary: 只写「暂无数据」等于把人晾在原地
domain: copy
scope: [web]
platform: any
context: zh
detect: judgment
source_tier: guideline
evidence:
  - ref: apple-hig
    loc: "Writing / Best practices / Provide clear next steps on any blank screens"
    relation: quote
    note: 空屏看不出下一步会让人无从下手
    clause: "Writing > Best practices > Provide clear next steps on any blank screens"
    url: "https://developer.apple.com/design/Human-Interface-Guidelines/writing"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
空白页不能只报「暂无数据」：要说清为什么空、能做什么，并尽量给一个可点的按钮或链接。

## 为什么
规范说空屏如果看不出下一步会让人手足无措，所以要引导人采取行动，并尽可能配一个按钮或链接；它同时提醒空状态通常是暂时的，别在上面放会消失的关键信息。

## 体征
列表页只有一行「暂无数据」；搜索无结果只写「没有找到相关内容」，不给清空筛选或换关键词的入口；空收藏夹里没有任何按钮。

## 修复
空状态写三件事：为什么空（还没有保存的方案／没有匹配的结果）、下一步做什么、一个按钮（「新建方案」「清空筛选条件」）；别在空态里放「你的积分 3 天后过期」这类会随状态变化的信息。

## 正例反例
正例：「还没有保存的方案。新建一个方案，或从模板开始。」配「新建方案」按钮。
反例：「暂无数据。」

## 证据与边界
> "Provide clear next steps on any blank screens." —— HIG / Writing

边界：规范针对 App 的空白屏。表格、日志这种数据为主的界面，一句「没有匹配记录，试试放宽筛选」就够，不必硬塞按钮；首次引导、无权限提示属于另外的组件，不要都当成空态。
