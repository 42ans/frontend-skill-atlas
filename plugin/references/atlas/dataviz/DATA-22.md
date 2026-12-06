---
id: DATA-22
type: rule
stance: suggestion
title: 高亮别超过一成
summary: 高亮越多越被稀释，最多高亮整幅视觉的约一成
domain: dataviz
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.145 / 高亮别超过一成"
    relation: quote
    note: 高亮效果会随被高亮内容的占比上升而稀释，上限约为整幅的一成
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

一幅视觉里被高亮的内容，面积不超过整幅的约 10%。

## 为什么

作者的判断是高亮会被比例稀释：被高亮的部分越多，每一处越不显眼。只有让大部分内容保持常态，少量高亮才形成对比。

## 体征

页面上大半数据点带底色或发光；每条结论都加粗变色；图例本身是彩色块，比数据还抢眼。

## 修复

圈出真正要读者先看的那一处，只给它高亮，其余回到常态样式；用高亮面积占整幅的比例自查，超过约 10% 就删到只剩一处。

## 正例反例

正例：折线图只把最后一个数据点标成强调色，其余线段为灰。
反例：十二个月里八个月的柱子都高亮，读者不知道看哪个月。

## 证据与边界

> "at most 10% of the visual design be highlighted" —— p.145

边界：10% 是作者给的量级，不是可精确测量的门槛；仪表盘里多张图各自高亮时，应按整屏而非单图累计，这样更容易超。（我们的判断）
可检测性：归人看——「高亮面积占比」要先认定什么算高亮，那是意图问题；面积本身也要渲染，两步都不该由扫描器猜。
