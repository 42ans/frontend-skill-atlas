---
id: RU-SP-02
type: technique
stance: suggestion
title: 留白从「太多」开始往回删
summary: 先给明显过多的空间，再往下删到满意
domain: space
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.68 / Ch.3 Layout and Spacing"
    relation: quote
    note: 原书主张先过量再逐步收回
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
更好的做法是先给明显过多的空间，再往回删到满意为止。

## 为什么
原书的理由是：单独盯着一个元素觉得「稍微多了点」，放到整个界面里往往刚好够用（p.69）。

## 体征
调间距的过程是往上加：12→16→20 一路试到「不挤了」就停；结果全站间距都是「刚好不难受」，页面没有一处喘息的地方。

## 修复
先把目标间距设成估计值的 2–3 倍（例如想要 16px 就先试 48px），再按现有档位往下降（48 → 32 → 24），降到「再降一档就显挤」的上一档停住，用那一档（倍数与这些具体数值均为应用值，非原书）。

## 正例反例
正例：先试 48px，再降到 32px 定为最终值。
反例：从 12px 开始一点点往上加到 16px 就收工。

## 证据与边界
> "A better approach is to start by giving something way too much space, then remove it until it you’re happy with the result" —— p.68

（原文 "until it you’re" 如此印出，疑为原书笔误，未改动。）这是调整手法，不是最终标准：删到满意后仍要能放进同一张间距尺度表。原书在 p.69 给了反例——仪表盘这类必须同屏的信息可以密，但那要是刻意的决定。
