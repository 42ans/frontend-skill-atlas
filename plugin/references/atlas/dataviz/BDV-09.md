---
id: BDV-09
type: rule
stance: constraint
title: 点图会抹平逐年起伏
summary: 只看首末两点的图，是摘要不是全貌
domain: dataviz
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: better-data-visualizations
    loc: "p.115 / Part II 图表类型"
    relation: quote
    note: 逐年剧烈波动时点图会掩盖
review: unreviewed
modality_check: 原文用 generally move in the same direction（通常同向），是经验判断；本库记为约束，判据是「中间波动是否被净变化掩盖且未声明」，边界已写明。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
首末两点的点图是摘要图，中间年份不显示。若中间数据逐年波动剧烈，不要用它——它会把波动抹平成一个平缓趋势。

## 为什么
书的对照很清楚：如果两点之间数据大致同向移动，点图足够；但如果数据逐年有剧烈变化，点图会掩盖这个模式（条形图也一样）（p.115）。读者看到的是「从 A 到 B 的平滑变化」，而真实的锯齿消失了。

## 体征
中间三年有暴涨与回落，图上只有一条直线；读者据此说「一直稳步增长」；同一份数据画折线后结论相反。

## 修复
先看中间数据：波动大就用折线（或加上全部点），只在趋势平稳时才用首末点图；用点图时在图上标注「仅显示首末观测」。

## 正例反例
正例：中间波动剧烈 → 折线 + 每年一个点。
反例：八年数据只画第一年与第八年两个点。

## 证据与边界
> "If the data between the two dots generally move in the same direction, a dot plot is sufficient. But if the data contain sharp variations year by year, a dot plot will obscure that pattern (as it also does for bar charts)." —— p.115

边界：这条不禁止首末点图——它的用途是**强调净变化**；被禁止的是「用净变化掩盖中间过程」而不声明。
