---
id: FDP-09
type: rule
stance: constraint
title: 多数字段必填时改标可选
summary: 满屏星号不如标出那几个「可以不填」
domain: component
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.81 / Form Design Patterns"
    relation: quote
    note: 用「问题协议」筛过之后，多数字段本应必填
review: unreviewed
status: draft
conflicts:
  - designing-interfaces（p.41）：那条要求清楚标出必填字段；本节在「多数字段本就必填」的前提下要求改为标注可选字段。条件不同、做法相反，不裁决。
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
当多数字段本来就该必填时，改标**可选**字段（如「（可选）」），而不是给每个必填项加星号。

## 为什么
书的前提是「问题协议」：每个字段都先问一句「真的需要吗」，筛过之后大多数字段应当必填（p.81）。于是星号成了噪音——满屏都是标记等于没有标记；真正稀缺的信息是「哪几个可以不填」。

## 体征
几乎每行标签后都挂着 `*`，顶部还有一句「* 为必填项」；用户看不出哪几项能跳过。

## 修复
先用问题协议删字段，再判断必填比例：多数字段必填 → 只标可选；必填是少数 → 只标必填。两种标法不同时使用。

## 正例反例
正例：「地址行 1」「城市」不加标记，「地址行 2（可选）」显式标出。
反例：九行标签各挂一个星号，附一句图例。

## 证据与边界
> "Thanks to the question protocol, most fields should be required, so we mark optional fields instead." —— p.81

边界：这条与 `FORM-08`（Designing Interfaces p.41：清楚标出必填字段）**条件相反、做法相反**——本库两边都收，不裁决。真正的共享前提是：标记要标在**少数**那一侧，让用户花最少的注意力知道哪些能跳过。
