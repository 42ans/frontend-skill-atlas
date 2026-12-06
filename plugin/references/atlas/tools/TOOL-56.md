---
id: TOOL-56
type: tell
stance: suggestion
title: 每个 URL 跑多次，断言按中位数判定
summary: 单次跑分天生会抖，多次加 median 才守得住阈值
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "@lhci/cli@0.16.1"
snapshot: "2026-12-01"
evidence:
  - ref: lighthouse-ci-docs
    loc: "Lighthouse CI 文档 / configuration > collect > numberOfRuns"
    relation: quote
    note: 这个选项存在的理由就是页面自身的波动
    clause: "ci.collect.numberOfRuns"
    url: "https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/configuration.md#numberofruns"
  - ref: lighthouse-ci-docs
    loc: "Lighthouse CI 文档 / configuration > assert > Aggregation Methods"
    relation: quote
    note: 多次运行的结果要先聚合再比阈值
    clause: "aggregationMethod"
    url: "https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/configuration.md#aggregation-methods"
  - ref: lighthouse-ci-docs
    loc: "Lighthouse CI 文档 / configuration > assert > Aggregation Methods"
    relation: quote
    note: median 取全部运行的中位数
    clause: "aggregationMethod: median"
    url: "https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/configuration.md#aggregation-methods"
  - ref: lighthouse-ci-docs
    loc: "Lighthouse CI 文档 / configuration > assert > Aggregation Methods"
    relation: quote
    note: optimistic 取最容易通过的那个值
    clause: "aggregationMethod: optimistic"
    url: "https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/configuration.md#aggregation-methods"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

每个 URL 用 `numberOfRuns` 跑多次，数值型断言显式写 `aggregationMethod: 'median'`，不要拿单次运行的结果下结论。

## 为什么

文档给 `numberOfRuns` 的用途就是「抵消页面自身的波动」——同一个页面两次跑出来的 LCP 本来就会差一截，跑一次等于拿单个样本判定。断言侧同样要选聚合方式：文档把四种并列列出，「按全部运行的中位数」是 `median`，「取最容易通过的那个值」是 `optimistic`。不写聚合方式时用的是默认 options，其中聚合方式就是 optimistic——所以想让阈值按中位数判，必须显式写出来。

## 体征

LCP 断言一会儿红一会儿绿，重跑就过；同一个提交两次构建结论不同；阈值一个没改，昨天过今天不过；`numberOfRuns` 被改成 1，或本地调试用的 `lhci collect --numberOfRuns=1` 被原样带进 CI 配置。

## 修复

`ci.collect.numberOfRuns` 保持文档默认的多次，需要更稳就往上加；给会抖的数值型断言补 `aggregationMethod: 'median'`，`assertMatrix` 里每条照样写。单次运行留给本地调试。

## 正例反例

正例：`collect: { numberOfRuns: 5 }` 配 `assertions: { 'largest-contentful-paint': ['error', { maxNumericValue: 2500, aggregationMethod: 'median' }] }`。
反例：跑一次就断言，配置里只有 `{ maxNumericValue: 2500 }`。

## 证据与边界

> "This option helps mitigate fluctuations due to natural page [variability](https://github.com/GoogleChrome/lighthouse/blob/v6.0.0-beta.0/docs/variability.md)." —— Lighthouse CI 文档 / configuration > collect > numberOfRuns

> "When checking the results of multiple Lighthouse runs, there are multiple strategies for aggregating the results before asserting the threshold." —— Lighthouse CI 文档 / configuration > assert > Aggregation Methods

> "Use the median value from all runs." —— Lighthouse CI 文档 / configuration > assert > Aggregation Methods

> "Use the value that is most likely to pass from all runs." —— Lighthouse CI 文档 / configuration > assert > Aggregation Methods

边界：文档把四种聚合方式并列给出，没有指定哪种该配哪类审计——`median` 适合会抖的数值指标，布尔型审计跑多少次结论都一样；`median-run` 是 Lighthouse 自己挑「最有代表性的一次」，对某条审计而言它不等于 `median`（文档明说两者可能不同）。跑几次是 CI 时长与稳定性的取舍，不是越多越好。
