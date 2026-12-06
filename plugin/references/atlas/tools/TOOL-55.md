---
id: TOOL-55
type: tell
stance: suggestion
title: 断言分 `error` 与 `warn` 两档，别全塞 `error`
summary: 全 error 把抖动审计变成天天红的噪音
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "@lhci/cli@0.16.1"
snapshot: "2026-12-01"
evidence:
  - ref: lighthouse-ci-docs
    loc: "Lighthouse CI 文档 / configuration > assert > Levels"
    relation: quote
    note: warn 档只打印，不产生非零退出码
    clause: "assert level: warn"
    url: "https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/configuration.md#levels"
  - ref: lighthouse-ci-docs
    loc: "Lighthouse CI 文档 / configuration > assert > preset"
    relation: quote
    note: 官方推荐预设自己就给抖动审计留了余地
    clause: "lighthouse:recommended"
    url: "https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/configuration.md#preset"
  - ref: lighthouse-ci-docs
    loc: "Lighthouse CI 文档 / configuration > assert > preset"
    relation: quote
    note: 预设是起点，可以再叠手写断言
    clause: "ci.assert.preset"
    url: "https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/configuration.md#preset"
  - ref: lighthouse-ci-docs
    loc: "Lighthouse CI 文档 / Getting Started > Add Assertions"
    relation: quote
    note: 先把没过的审计逐条关掉，再往回升
    clause: "Add Assertions"
    url: "https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/getting-started.md#add-assertions"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

断言按审计的稳定性分档：能归因、修得动的审计用 `error` 拦构建，本来就抖的指标先给 `warn`，稳一阵再升上去。

## 为什么

两档的差别只在后果：`warn` 档「结果打印到 stderr，但失败不产生非零退出码」，`error` 档才会。所以全设 `error` 不是更严格，而是把噪声接进红灯：性能指标天生会抖，一条偶发失败就让整条构建变红，团队很快学会重跑而不看日志。Lighthouse 团队的推荐预设就分档：非性能审计要求满分、性能机会项报失败，指标分数只告警；文档的理由很直——这是「对抖动的审计关掉硬失败」的更现实基线。

## 体征

第一次上 CI 就把几十条断言全设 `error`，构建长期红，最后靠重跑过关；为了变绿删掉整个 `assert` 段，而不是把那两条降成 `warn`；日志里的 warning 一屏没人看。

## 修复

先只挂 `preset: 'lighthouse:recommended'`，跑一次，看日志里没过的审计；能当场修的修，短期修不了的改成 `warn` 或 `off`，修好一条升回 `error`。文档把这叫 burndown——把失败的审计当待办清掉。留下的 `warn` 不是放水，记录还在，只是不拦。

## 正例反例

正例：`assertions: { 'color-contrast': 'error', 'largest-contentful-paint': ['warn', { maxNumericValue: 2500 }] }`——确定的先拦，抖的先告警。
反例：所有键一律 `error`，第一周就有人把 CI 关掉。

## 证据与边界

> "The audit result will be checked, and the result will be printed to stderr, but failure will not result in a non-zero exit code." —— Lighthouse CI 文档 / configuration > assert > Levels

> "This is a more realistic base that disables hard failures for flaky audits." —— Lighthouse CI 文档 / configuration > assert > preset

> "There are three presets available to provide a good starting point. Presets can be extended with manual assertions." —— Lighthouse CI 文档 / configuration > assert > preset

> "To get back to passing, inspect the log output of the build and disable the audits that failed. Treat this as a burndown list of your team of issues to fix!" —— Lighthouse CI 文档 / Getting Started > Add Assertions

边界：档位只管「失败是否拦构建」，不改阈值——`error` 改 `warn` 不会让阈值变宽，反过来调松阈值也不会变档。文档没规定哪些审计该是 `warn`，只说明推荐预设自己的分法；推广到自配断言属建议而非禁令：一个全 `error` 但每条都稳定可修的配置，比一堆常年 `warn` 更健康。
