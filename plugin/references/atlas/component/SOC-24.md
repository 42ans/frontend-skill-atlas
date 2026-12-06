---
id: SOC-24
type: principle
stance: suggestion
title: 相关性排序有时优于新鲜度
summary: 倒序是默认，不是硬规则
domain: component
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: designing-social-interfaces
    loc: "p.332 / Ch.9 The Global Soapbox"
    relation: quote
    note: 倒序不是硬规则，重流可按相关性排
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

按日期倒序不是硬规则；条目量大的流里，按相关性排有时更合理。

## 为什么

原书在「新鲜度」一节先定了默认（新的在前），紧接着自己划界：这不是 hard-and-fast rule，尤其要过滤高流量流的时候，相关性可能更有用。它给的是例外，不是替换。

## 体征

一个每天进很多条的流仍然只按时间排，昨天真正重要的那几条一早被冲走；或者反过来，纯算法排序把「最新」藏得找不到。

## 修复

默认仍是倒序；为高流量流提供「相关」档作为第二排序，切换控件放在列表头可见处，两种排序都要能看出当前是哪一档。

## 正例反例

正例：列表头「最新 | 相关」两个切换项，默认「最新」，切到「相关」后顺序明显变化。
反例：只按算法排，没有任何办法回到纯时间序。

## 证据与边界

> "Sorting by relevance might make more sense at times, especially when having to filter heavy streams" —— p.332

边界：原文是 sometimes（有时），同页仍把「新的在前」定为默认；这条不是给算法排序开的口子——它要求「最新」始终可达。小社区条目不多时按相关性排没有收益。
