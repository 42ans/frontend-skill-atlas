---
id: ETS-17
type: rule
stance: suggestion
title: 两端对齐按段落算，不按行算
summary: 逐行填满会让相邻行字距忽宽忽窄
domain: typography
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-elements-of-typographic-style
    loc: "p.192 / The State of the Art"
    relation: quote
    note: 好的两端对齐以段落为单位计算
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
判断断行应以整段为范围反复重算，而不是逐行贪心地把当前行填满。逐行对齐会让相邻行的字距忽宽忽窄，段落颜色出现斑驳。

## 为什么
书的判断是：好的两端对齐是按段落计算，而不是按行（p.192）。逐行处理的代价总在下一行结算——这一行为了填满被拉得很开，下一行就不得不挤，两个相邻行的质地因此完全不同。

## 体征
两端对齐的段落里，有的行字距明显松、有的明显紧；改成左对齐后这种「花」立刻消失；换行位置总在最后几个词处被迫调整。

## 修复
能用左对齐就用左对齐；必须两端对齐时，选用支持段落级断行优化的排版路径（或手工调整最差的那几行），不要只靠逐行拉伸。

## 正例反例
正例：段落整体重排后各行字距接近，段面颜色均匀。
反例：逐行 `text-align: justify` 且无断字，出现「河流」与「黑带」。

## 证据与边界
> "Good justification is calculated paragraph by paragraph instead of line by line." —— p.192

边界：这条讲的是**断行算法**的粒度，不反对两端对齐本身；短标题、表格、代码块没有段落连续性，不适用。
