---
id: SPC-02
type: technique
stance: suggestion
title: 标题外边距用 em 贴近下文
summary: 标题用 em 定外边距，间距随字号放大而更贴近下文
domain: space
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.104 / 标题用 em 贴近下文"
    relation: quote
    note: 标题的外边距以自身字号为基准，大标题得到更大的间距
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

标题的外边距用 em 定，间距随标题自身字号缩放，标题因此更贴近它的下文。

## 为什么

em 相对元素自身字号计算，于是一个 h1 的 margin 天然大于 h3 的。原书明确指出 em 外边距相对标题自身字号；作者用它让层级差体现在间距上，而不是给每个级别手写一套像素。

## 体征

- h1 到 h4 的外边距写成同一组 px，大标题显得挤、小标题显得散。
- 换字号或换断点后，标题与正文的间距关系就变样。
- 标题上下等距，看起来漂在前后两段之间，读者读不出它属于下文。

## 修复

标题外边距改用 em，并让下边距小于上边距（如 `margin: 2em 0 0.5em`），标题就更靠近它引出的正文。（2em / 0.5em 为应用值，非原书）

## 正例反例

正例：`h2 { margin: 2em 0 0.5em }` —— 上远下近，标题挂在下一段头上。
反例：`h2 { margin: 24px 0 }` —— 上下等距，标题归属不明。

## 证据与边界

> "a margin set in em on a heading will be relative to its own font size" —— p.104

边界：适合正文型版面里的标题。导航、按钮、表格表头这类固定尺寸的标签，字号与间距都不随文档层级变，用 px 更可控。
