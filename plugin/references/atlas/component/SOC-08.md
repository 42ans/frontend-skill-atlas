---
id: SOC-08
type: rule
stance: constraint
title: 帖子默认倒序
summary: 列表默认新的在前，排序键要标出来
domain: component
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.323 / Ch.9 The Global Soapbox"
    relation: quote
    note: 帖子列表按时间倒序呈现
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

帖子列表默认按时间倒序呈现，新内容在前。

## 为什么

原书在「帖子的呈现」里把它列为第一项规定，并配了归档、前后翻页与订阅一组设施；本条只交代排序本身，因果未展开。

## 体征

列表按「最后回复」或热度混排，新帖被压到很后面；时间戳就在旁边，但顺序和时间对不上，列表头也不说当前是按什么排的。

## 修复

默认排序键设为发布时间降序；需要「最后回复」排序时，作为可切换的第二选项，并在列表头写明当前用的是哪一档。

## 正例反例

正例：第一屏最上面是十分钟前的帖，往下时间递减，列表头写「最新发布」。
反例：默认按热度排，新帖要往下翻很久才出现，界面不显示当前排序。

## 证据与边界

> "Present posts in reverse chronology" —— p.323

边界：书自己说这不是硬规则——条目量大的流有时按相关性排更合理，且必须让用户找得到「最新」这一档（p.332）。置顶属于例外，但要有视觉标记，否则读者会以为排序坏了。
