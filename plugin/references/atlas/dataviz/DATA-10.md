---
id: DATA-10
type: technique
stance: suggestion
title: 标题位写结论
summary: 顶部标题写结论或行动，不写「2015 预算」
domain: dataviz
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.157 / Ch.5 Think Like a Designer"
    relation: quote
    note: 标题位留给 action title，而不是描述
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
图表和页面顶部的标题位，要写结论或希望受众采取的行动，而不是「2015 预算」这类描述性标题。

## 为什么
原书：标题栏是页面上最先被看到的位置，却常被用来放重复的描述性标题；把结论或建议放进去，受众不会错过，也预告了后面要讲什么（p.157）。想让受众得出的结论，就用文字说出来，别指望他们从图上推（p.157）。

## 体征
标题写「各渠道转化率」「第三季度销售」；读完图不知道作者想说什么，要自己总结。多页报告只读标题串不出故事。

## 修复
把标题改写成完整句子，主语是结论（例如「移动端结算失败拉低了整体转化率」），而不是指标名。标题放不下就压缩，不要把结论挪到脚注。同一页的图、注释、正文都要支持这句话。

## 正例反例
正例：标题「结算失败拉低转化率，移动端最重」。
反例：标题「转化率分析」。

## 证据与边界
> "Instead use this space for an action title." —— p.157

边界：原书这条写在 Action titles on slides 里，主要针对幻灯片和报告的标题位；p.197 进一步说 action title 是「只读标题就能读出故事」的前提。原书没有要求每一张小图都配结论句，仪表盘里的次级图仍可用描述性短标题。
