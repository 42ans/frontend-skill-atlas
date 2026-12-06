---
id: TOOL-39
type: rule
stance: constraint
severity: P2
title: 截图基线要在生成它的环境里跑
summary: 换机器换浏览器，截图红了不一定是页面坏了
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "@playwright/test@1.55.0"
snapshot: "2026-12-01"
evidence:
  - ref: playwright-docs
    loc: "Playwright 文档 / Visual comparisons / Introduction"
    relation: quote
    note: 文档先把渲染差异的来源列成一串，再给出一条可执行的要求
    clause: "Visual comparisons / Introduction"
    url: "https://playwright.dev/docs/test-snapshots"
  - ref: playwright-docs
    loc: "Playwright 文档 / Visual comparisons / Generating screenshots"
    relation: quote
    note: 基线文件名自带浏览器与平台，说明它本来就是分环境的东西
    clause: "Visual comparisons / Generating screenshots"
    url: "https://playwright.dev/docs/test-snapshots"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

`toHaveScreenshot()` 的基线图和跑它的环境绑在一起：同一宿主 OS、同一浏览器版本、同样的无头模式与设置；不同浏览器、不同平台各有各的基线。页面有意变了，用 `--update-snapshots` 重新生成基线，并把 `*-snapshots/` 目录连同测试文件一起提交进版本库。

## 为什么

文档先把渲染差异的来源列清楚——宿主 OS、版本、设置、硬件、供电方式、无头模式——然后给出唯一的要求：在生成基线图的同一环境里跑测试，截图才可比。基线文件名里的 `chromium-darwin` 说的是同一件事：浏览器与平台不同，渲染与字体就不同，必须各留一份基线。所以截图红了先分两类：页面真的变了，还是跑的环境换了。

## 体征

本地 `--update-snapshots` 生成基线、提交上去，CI 全红且重跑仍红；同一页面在开发机绿、在 Linux runner 上差异面积很大；仓库里只有一个平台后缀的基线，却在两种 runner 上跑；修红的方式是把 `maxDiffPixels` 一路调大。

## 修复

把跑测试的环境钉死：OS、浏览器版本、无头模式、视口与字体设置都在基线生成时定下来，基线在哪台机器或哪个容器里生成，就在哪里跑；每个平台各生成、各提交自己的基线。页面有意变化时跑 `npx playwright test --update-snapshots`，连同 `*-snapshots/` 目录一起提交，让图片 diff 进 code review；易变区域用 `stylePath` 的样式表盖掉，而不是放宽像素容差。

## 正例反例

正例：CI 镜像与本地用同一个 Playwright 版本与浏览器构建，基线按 `chromium-darwin` 这样的名字分开存，改版后用 `--update-snapshots` 更新并 review。
反例：在 mac 上 `--update-snapshots`，把 PNG 提交给 Linux CI 跑；红了就把 `maxDiffPixels` 调到很大。

## 证据与边界

> "Browser rendering can vary based on the host OS, version, settings, hardware, power source (battery vs. power adapter), headless mode, and other factors. For consistent screenshots, run tests in the same environment where the baseline screenshots were generated." —— Playwright 文档 / Visual comparisons / Introduction

> "Screenshots differ between browsers and platforms due to different rendering, fonts and more, so you will need different snapshots for them." —— Playwright 文档 / Visual comparisons / Generating screenshots

边界：文档列的是一串环境因素，视口没有被单独点名——它是「settings」里的一项，本条按这个读法把它算进环境。容差（`maxDiffPixels`）是给抗锯齿这类噪声用的，不承担「跨环境也能过」的职责。跨浏览器、跨平台的基线永远分开存，没有合成一份的选项。
