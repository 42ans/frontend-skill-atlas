---
id: TOOL-54
type: rule
stance: constraint
severity: P1
title: 断言键用审计 ID 或 `categories:<id>`，`error` 档才拦构建
summary: 键分审计与分类两层，档位不为 error 就拦不住
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "@lhci/cli@0.16.1"
snapshot: "2026-12-01"
evidence:
  - ref: lighthouse-ci-docs
    loc: "Lighthouse CI 文档 / configuration > assert > assertions"
    relation: quote
    note: 断言的最小单位是单条审计
    clause: "ci.assert.assertions"
    url: "https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/configuration.md#assertions"
  - ref: lighthouse-ci-docs
    loc: "Lighthouse CI 文档 / configuration > assert > Categories"
    relation: quote
    note: 分类分数是另一层断言键
    clause: "categories:<categoryId>"
    url: "https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/configuration.md#categories"
  - ref: lighthouse-ci-docs
    loc: "Lighthouse CI 文档 / configuration > assert > Categories"
    relation: quote
    note: 分类断言不会顺带断言分类下的单条审计
    clause: "categories:<categoryId>"
    url: "https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/configuration.md#categories"
  - ref: lighthouse-ci-docs
    loc: "Lighthouse CI 文档 / configuration > assert > Levels"
    relation: quote
    note: 只有 error 档失败才产生非零退出码
    clause: "assert level: error"
    url: "https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/configuration.md#levels"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

断言写成 `"<audit-id>": ["error"|"warn", { 阈值 }]`：守单条审计就按审计 ID 写，守分类总分就按 `categories:<categoryId>` 写，阈值属性写在 options 里。只有 `error` 档的失败会让进程以非零码退出。

## 为什么

文档把断言分成两层：任何审计的结果都能被断言；分类分数也能，键写作 `categories:<categoryId>`，格式相同。两层互不代劳：分类断言只影响分类分数，不碰该分类下的单条审计——「performance 90 分」不等于「LCP 达标」。档位决定后果：`error` 档失败会以非零退出码结束，`warn` 只打印；没列进 `assertions` 的审计按 `off` 处理，默认不检查。断言写得再细，档位是 `warn` 也拦不住回归。

## 体征

构建一直绿，日志里却全是断言失败（清一色 `warn`）；写了 `categories:performance` 就以为 LCP、CLS 被一起守住了；只给字符串档位、不给 options，于是拿默认阈值卡所有审计。

## 修复

按要守的对象选键：单条审计用审计 ID（`largest-contentful-paint`、`color-contrast`），分类总分用 `categories:<categoryId>`。按要守的值选属性：分数用 `minScore`，条数用 `maxLength`，毫秒这类数值用 `maxNumericValue`。同一套断言要分 URL 时用 `assertMatrix` 加 `matchingUrlPattern`；每个键都显式给 options，不靠默认值。

## 正例反例

正例：`assertions: { 'categories:performance': ['error', { minScore: 0.9 }], 'largest-contentful-paint': ['error', { maxNumericValue: 2500 }] }`。
反例：`assertions: { 'largest-contentful-paint': 'warn' }`，然后说「CI 里跑了性能」。

## 证据与边界

> "The result of any audit in Lighthouse can be asserted." —— Lighthouse CI 文档 / configuration > assert > assertions

> "The score of any category in Lighthouse can also be asserted." —— Lighthouse CI 文档 / configuration > assert > Categories

> "Note that this just affects the _category score_ and will not affect any assertions on individual audits within the category." —— Lighthouse CI 文档 / configuration > assert > Categories

> "The audit result will be checked, the result will be printed to stderr, and failure will result in a non-zero exit code." —— Lighthouse CI 文档 / configuration > assert > Levels

边界：三个属性对应的字段（`minScore` 对 `score`、`maxLength` 对 `details.items.length`、`maxNumericValue` 对 `numericValue`）见文档 assert > Properties；不写 options 时用默认选项（聚合 optimistic、`minScore` 为 1），只写字符串档位等于要求满分。
