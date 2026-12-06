---
id: MIM-08
type: rule
stance: constraint
title: 菜单项位置不得变动
summary: 按使用频率重排，等于废掉用户的位置记忆
domain: layout
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: designing-with-the-mind-in-mind
    loc: "Ch.10 / Our Peripheral Vision is Poor"
    relation: quote
    note: 别在菜单、列表、面板里挪动条目
review: unreviewed
modality_check: 原文用 should never（永远不该），语气本身就是禁令；A16 抓到的是句中没有 should 而是 should never，本库保留约束级别。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
菜单、列表与图标面板中的项目顺序必须固定。不要按使用频率动态重排、也不要因为「更常用」而移位。

## 为什么
书的措辞很重：应用永远不该在菜单、列表或面板里挪动条目，因为那会让用户学不会条目位置，从此只能永远线性搜索（Ch.10）。位置记忆是熟练操作的前提——重排把熟练用户打回新手。

## 体征
「常用功能」自动上浮，顺序每周都变；菜单按点击频次排序；用户每次都要扫一遍全表。

## 修复
顺序一旦发布就固定；需要高频入口时**增加**一个位置（置顶区、快捷区），而不是把原条目挪走；排序留给用户主动选择。

## 正例反例
正例：菜单顺序稳定，另设「最近使用」区且不改动主列表。
反例：主菜单按点击率自动排序，用户每次重新找。

## 证据与边界
> "That is why applications should never move items around in menus, lists, or pallets. Doing that prevents users from learning item positions, thereby dooming them to search linearly forever." —— Ch.10 / Our Peripheral Vision is Poor

边界：一次性引导流程、用户主动自定义排序、按时间自然排序的列表（消息流、日志）不受此限——那里顺序本身就是语义。
