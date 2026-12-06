---
id: TOOL-52
type: check
stance: constraint
severity: P1
title: incomplete 与 violations 分开处理
summary: 只断言 violations 为空，等于把待复核项当成通过
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "@axe-core/playwright@4.14.1"
snapshot: "2026-12-01"
evidence:
  - ref: axe-core-docs
    loc: "axe-core 文档 / axe.run / Results Object"
    relation: quote
    note: incomplete 是单独分出来给人复核的一档
    clause: "axe.run > Results Object > incomplete"
    url: "https://github.com/dequelabs/axe-core/blob/v4.14.1/doc/API.md"
  - ref: axe-core-docs
    loc: "axe-core 文档 / axe.run / Results Object / result arrays"
    relation: quote
    note: 这一档是被中止、要再测的，不是通过
    clause: "axe.run > Results Object > incomplete"
    url: "https://github.com/dequelabs/axe-core/blob/v4.14.1/doc/API.md"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

断言 `violations` 之外，把 `incomplete` 单独取出来处理：显式断言并附理由，或者落成一份人工复核清单。不要把它和 `violations` 混成一个数组，也不要只断言 `violations` 为空就收工。

## 为什么

文档把结果分成四档，`incomplete` 又叫 review items，是「既不能判定通过、也不能判定失败」的节点，而且「单独分出来，就是为了让人工界面把它们显示给人看」。同一个页面的另一个说法更明确：这一档是被中止、需要进一步测试的结果——它不是通过。

所以 `expect(results.violations).toEqual([])` 只锁住了机器确证失败的那一档。如果 `incomplete` 有内容却没人看，测试的绿灯只覆盖了结论的一半，而另一半连出口都没有。

## 体征

测试只读 `results.violations`；`incomplete` 被 `concat` 进 `violations` 一起断言（于是人工项变成红灯，被人顺手加进忽略列表）；CI 日志里从没出现过 `incomplete`；同一页面两次扫描 `incomplete` 数量变了，没人能解释。

## 修复

分两条断言，各给出口：`expect(results.violations).toEqual([]);` 之后单独处理 `results.incomplete`——要么把它映射成 review 清单（规则 id、target、help）写进构建产物或 PR 评论，要么断言为空并在旁边注明「这些节点已人工确认，见某条记录」。让 CI 对 `incomplete` 也红时，理由要写在同一处。

## 正例反例

正例：`expect(r.violations).toEqual([]);` 加一段把 `r.incomplete` 写成清单的逻辑，PR 里逐条签字。

反例：`expect([...r.violations, ...r.incomplete]).toEqual([]);`——两类混在一起，人工项从此只能被整体忽略。

## 证据与边界

> "They are separated out in order that a user interface can display these to the user for manual review" —— axe-core 文档 / axe.run / Results Object

> "these results were aborted and require further testing" —— axe-core 文档 / axe.run / Results Object / result arrays

边界：本条不要求把 `incomplete` 一律当失败——它天然带噪声（背景图上的文字对比度就常常判不了）。要求的是「有结论」：人工确认为误报要留记录，没法判就承认它还没被判断，沉默不算结论。另外 `resultTypes` 可以只取部分结果类型来省时间，但用它跳过 `incomplete`，等于放弃这一档。
