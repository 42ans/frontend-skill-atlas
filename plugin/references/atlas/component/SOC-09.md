---
id: SOC-09
type: rule
stance: constraint
title: 改稿不顶帖
summary: 编辑只加「已更新」，不挪时间流位置
domain: component
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.324 / Ch.9 The Global Soapbox"
    relation: quote
    note: 标记已更新但不移动它在时间流里的位置
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

编辑旧帖后，只在主屏、索引与归档里标出「已更新」，不把它挪回时间流顶部。

## 为什么

原书把「更新」和「新内容」当两件事：列表位置表示它何时首次出现，更新标记表示它被改过。混在一起，旧帖就能冒充新帖，读者点进「新」内容发现只是补了个链接。

## 体征

改一个错别字，帖子就跳到列表第一位；有人靠反复小改把自己钉在首页；读者按时间读下来，发现顺序被编辑动作打乱。

## 修复

保存编辑只写 updated_at 并渲染「已更新」徽标，排序继续用发布时间；确有重大更新时，由作者另发一条新帖并在旧帖里链过去。

## 正例反例

正例：两年前的教程被修订，列表里它还在原位，标题旁多一个「已更新」。
反例：编辑保存后帖子回到首页顶端，点进去发现只改了一个标点。

## 证据与边界

> "the post has been updated without moving the post in the time stream" —— p.324

边界：书这条写在博客后台的语境；讨论区里版主编辑主题帖（改标题、加标签）同理。锁定、置顶这类状态变化不算编辑，它们会在列表上改变位置，属于另一件事。
