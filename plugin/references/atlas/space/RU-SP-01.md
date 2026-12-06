---
id: RU-SP-01
type: tell
stance: constraint
title: 补到不难看为止，只得最低留白
summary: 边看边补出来的留白只够「不难看」，不够好看
domain: space
scope: [web]
platform: any
severity: P1
detect: render
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.67 / Ch.3 Layout and Spacing"
    relation: quote
    note: 加出来的留白只到「不显得难看」的下限
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
用「看着挤就补一点」的方式加留白，元素只会得到「不至于明显难看」所必需的最低留白量。

## 为什么
原书说：要把东西做得真正好看，通常需要比「不难看」更多的留白（p.67）。

## 体征
区块之间 8–12px、卡片内边距 12px；区块靠 1px 边框和背景色区分，而不是靠空白；一屏塞满内容，最外层容器边缘直接贴着元素；表单项之间只隔 8px。

## 修复
把现有间距翻倍再回看：卡片内边距 12 → 24，区块之间 16 → 32，页面左右留白 16 → 32（这些目标值为应用值，非原书）；不够再加一档，不要在原来的档位上下微调。

## 正例反例
正例：卡片 padding 24px、块间距 32px，靠留白分组。
反例：卡片 padding 12px、块间距 8px，全靠边框和底色分隔。

## 证据与边界
> "elements are only given the minimum amount of breathing room necessary to not look actively bad" —— p.67

原书针对的是「边看边加」这种增量式做法，不是给所有界面定一个下限。高密度界面（p.69）是例外，但原书要求那必须是刻意决定，而不是默认结果。
