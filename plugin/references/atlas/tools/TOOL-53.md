---
id: TOOL-53
type: rule
stance: constraint
severity: P2
title: lighthouserc 的三段：collect / assert / upload
summary: 采集、判定、上报各归各段，阈值不属于 collect
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "@lhci/cli@0.16.1"
snapshot: "2026-12-01"
evidence:
  - ref: lighthouse-ci-docs
    loc: "Lighthouse CI 文档 / Getting Started > Overview"
    relation: quote
    note: 一句话把采集、断言、上报串成一次构建的流水线
    clause: "Getting Started > Overview"
    url: "https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/getting-started.md#overview"
  - ref: lighthouse-ci-docs
    loc: "Lighthouse CI 文档 / configuration > assert"
    relation: quote
    note: assert 的产出是退出码，不是报告
    clause: "ci.assert"
    url: "https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/configuration.md#assert"
  - ref: lighthouse-ci-docs
    loc: "Lighthouse CI 文档 / configuration > upload > target"
    relation: quote
    note: upload 只负责把结果送到某个 target
    clause: "ci.upload.target"
    url: "https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/configuration.md#target"
  - ref: lighthouse-ci-docs
    loc: "Lighthouse CI 文档 / configuration > collect > staticDistDir"
    relation: quote
    note: staticDistDir 是让 LHCI 自己起本地静态服务器加载产物
    clause: "ci.collect.staticDistDir"
    url: "https://github.com/GoogleChrome/lighthouse-ci/blob/v0.16.1/docs/configuration.md#staticdistdir"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

`lighthouserc` 的 `ci` 下三段各管一件事：`collect` 跑 Lighthouse 并把报告落盘，`assert` 按阈值判定并用退出码表态，`upload` 把报告送到目标位置。阈值写在 `assert` 段，不写进 `collect`。

## 为什么

Getting Started 用一句话描述整条流水线：每次提交在项目的 URL 上跑 Lighthouse、自动断言重要审计通过、再把报告上传供人查看——这就是 `collect` → `assert` → `upload` 的顺序。只有 `assert` 会产生非零退出码，它的定义是「断言配置里的条件，有失败就以相应状态码退出」；`upload` 的定义是「报告送到哪个目标」，不判定成败。所以「CI 里跑了 Lighthouse」和「CI 会拦回归」是两件事，后者必须落在 `assert` 段。

## 体征

只写了 `collect`，构建一片绿但什么都没拦；把 `assertions` 塞进 `collect` 的 `settings`；只配 `upload.target` 就以为上了质量闸门；`upload` 排在 `assert` 前，还没判定就先上传。

## 修复

按段归位：`ci.collect` 放 `url` / `staticDistDir` / `numberOfRuns`，`ci.assert` 放 `assertions` 或 `preset`，`ci.upload` 放 `target`。三段连着跑交给 `lhci autorun`。

## 正例反例

正例：`ci: { collect: { staticDistDir: './dist' }, assert: { preset: 'lighthouse:recommended' }, upload: { target: 'temporary-public-storage' } }`。
反例：只配 `collect`，达标与否靠人翻报告。

## 证据与边界

> "After this guide, your build system will be running Lighthouse on your project's URLs on every commit, automatically asserting that important Lighthouse audits pass, and uploading the reports for manual inspection." —— Lighthouse CI 文档 / Getting Started > Overview

> "Asserts the conditions in the Lighthouse CI config and exits with the appropriate status code if there were any failures." —— Lighthouse CI 文档 / configuration > assert

> "The target location to which Lighthouse CI should upload the reports." —— Lighthouse CI 文档 / configuration > upload > target

> "The path to the directory where the project's productionized static assets are kept. Lighthouse CI uses this to spin up a static server on your behalf that will be used to load your site." —— Lighthouse CI 文档 / configuration > collect > staticDistDir

边界：三段不是命令全集——`healthcheck`、`open`、`wizard`、`server` 不在必经流程里。`collect.staticDistDir` 起的是本地静态服务器，文档对这一项留了一句全大写的 DO NOT：`url` 指向的不是 `localhost`，或项目要用 `startServerCommand` 起独立服务器时，不要用它。
