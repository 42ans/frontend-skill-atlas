---
id: CLREQ-06
type: rule
stance: constraint
severity: P2
title: 数字和百分号不许拆行
summary: 百分号、度数符号与其前的数字不能被断行分开
domain: typography
scope: [web]
platform: web
detect: render
source_tier: standard
evidence:
  - ref: clreq
    loc: "6.1.2.2 Digits and their prefix and suffix（p.76）"
    relation: quote
    note: 数值与其后符号属不可分单元
    clause: "6.1.2.2 Digits and their prefix and suffix（6.1.2 Prohibition rules for unbreakable marks）"
    url: "https://www.w3.org/TR/clreq/#h-digits_and_their_prefix_and_suffix"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

百分号、千分号、度数符号（°、℃、℉）与其前面的阿拉伯数字之间不能断行。

## 为什么

原文把这条直接列进符号分离禁则，没有展开理由。后果是读得出来的：符号被拆到下一行，会被当成下一行的开头，读成另一个数。

## 体征

上一行以「25」结尾、下一行以「%」开头；「37」与「℃」被切在两行，中间隔着一个换行。

## 修复

把「数值＋符号」整体包进 white-space: nowrap 的 span；不要在数字与 % 之间插空格（那个空格正是断行点）；容器不要设 overflow-wrap: anywhere。

## 正例反例

- 正例：<span class="nowrap">25%</span>，窄栏里整体挪到下一行。
- 反例：正文写成「25 %」，中间一个空格，正好断在符号前。

## 证据与边界

> "The percent sign (%), thousandth sign (‰), degree symbol (°, ℃, ℉) and the European numerals preceding them cannot be separated into two lines." —— 6.1.2.2 Digits and their prefix and suffix（p.76）

来源笔记 CLREQ-LB-09。边界：窄表格、价格标签在极限宽度下 nowrap 会溢出；此时优先改列宽或缩字号，不要让符号掉行。货币符号与数字、上下标与被注文字受同一条规则保护（见 6.1.2.2、6.1.2.3）。
可检测性：需真渲染——数字与单位是否被拆到两行由行盒决定，见 `render-check 脚本`（headless 浏览器里量 Range 的 client rects）。
