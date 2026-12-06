---
id: TYPO-07
type: principle
stance: suggestion
title: 大字号撑得住轻字重
summary: 字够大时轻字重也读得清，尺寸与字重可互相顶替
domain: typography
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: on-web-typography
    loc: "p.69 / Ch.4 Choosing and pairing typefaces"
    relation: quote
    note: 大字号下轻字重仍然易读，尺寸可换字重
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

字号足够大时，细而轻的字重也容易读；尺寸与字重在一定范围内可以互相顶替——标题放大后不必再靠加粗抢注意力。

## 为什么

原书的因果是余量：字越大（尤其在印刷或高分辨率屏上），笔画的细节越有余地被看清，所以纤细、轻的字重也读得动。

## 体征

32px 的 h1 用了 700，笔画糊成一块，眯眼缩小看只剩三条墨杠；把它降到 500 或 400 后，层级靠尺寸与留白反而更清楚，页面也安静下来。

## 修复

大标题把字重往下调一档：700 → 500（或 400），字号差保持不变，正文不动。字体没有中间档时，先在家族里找 500 这类真字重，别让浏览器合成假粗。

## 正例反例

- 正例：h1 用 40px / 500，层级来自尺寸与留白，笔画不糊。
- 反例：h1 32px / 700 配正文 16px / 400，标题黑成一团，与正文的差别只剩「粗」。

## 证据与边界

> "At larger sizes—especially in print or on a higher-resolution display—even delicate, light weights are easily readable." —— p.69

原书说的是「可以」：轻字重在大字号上读得清，紧接着的限定是文字别太多——装饰性字体只适合几个词的短标题（p.69 同页）。正文与长标题不适用；「高分辨率屏」是它给的前提之一，普通密度屏上轻字重仍可能发虚（渲染差异见 p.64–65）。
