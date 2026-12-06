---
id: DATA-29
type: principle
stance: suggestion
title: 强调一个点会压掉其他点
summary: 高亮一处，别处更难看见；探索期先别强调
domain: dataviz
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.128"
    relation: quote
    note: 高亮一点会让其他点更难看见
  - ref: storytelling-with-data
    loc: "p.128"
    relation: quote
    note: 探索阶段少用前注意属性，解释阶段才用
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
高亮一个点会让其他点更难被看到；所以强调要留给解释阶段，探索阶段尽量不强调。

## 为什么
原书未展开更深的原因；它只指出高亮一处会让其他点更难看见，所以强调是解释时才付得起的代价。

## 体征
探索用的仪表盘每张图都默认高亮一个红点，看每张图都先被那个点拽走，比较不了整张分布。

## 修复
探索视图里去掉高亮，所有点用同一中性色；只在对外讲述的那一版里保留一处高亮。

## 正例反例
正例：探索版全灰，汇报版只把一个异常点标红。
反例：探索用的散点图默认把最大值标红，读者只看最大值。

## 证据与边界
> "when you highlight one point in your story, it can actually make other points harder to see" —— p.128
> "When you’re doing exploratory analysis, you should mostly avoid the use of preattentive attributes for this reason. When it comes to explanatory analysis, however, you should have a specific story you are communicating to your audience." —— p.128

边界：引文用 "in your story" 限定在讲述场景；本条据此把强调留到解释阶段，探索阶段的中性呈现是同一主张的应用。强调本身不是错，错在探索时提前用掉。
