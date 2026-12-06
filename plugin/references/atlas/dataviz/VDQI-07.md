---
id: VDQI-07
type: rule
stance: constraint
title: 图不许脱离上下文引数据
summary: 去掉基准与背景的数字，读者会读出原书没说的结论
domain: dataviz
scope: [web]
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.71 / Ch.2 Graphical Integrity"
    relation: quote
    note: 原书的底线句：图不得把数据从上下文里摘出来
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
图形不得把数据从上下文里摘出来。

## 为什么
原书未展开因果，只给了这条禁令（p.71）——它出现在整章拆解失真之后，是对前面所有例子的收束：数据的比较基准、时间范围、口径、单位，都是图的一部分，抽掉任何一样，读者读到的不再是原来那个结论。

## 体征
图里只有一年、没有前几年；纵轴范围不说；百分比不说基数；货币不说币种与是否通胀调整；同一张图上的两条线来自不同口径。

## 修复
把上下文写进图里而不是脚注：纵轴范围标出来，单位进轴标签，比较的基准（去年、行业均值）画成参考线，口径差异写进标题或副标题。删不掉的部分宁可写短，也不要留白让读者猜。

## 正例反例
正例：标题写「2025 年 Q3 退货率 4.2%，同比 +0.6pp」，图上画出基准线。
反例：标题只有「4.2%」，没有时间、没有基准、没有口径。

## 证据与边界
> "Graphics must not quote data out of context." —— p.71

边界：不是「所有图都要写满说明」——图内高密度标注是另一回事（见 `VDQI-24` 的标注密度）。这条要求的是**结论成立所需的那几项上下文**在场，不是把方法学搬进图里。
