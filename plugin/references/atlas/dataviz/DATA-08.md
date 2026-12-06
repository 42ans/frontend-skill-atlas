---
id: DATA-08
type: rule
stance: constraint
title: 去掉轴标签的尾零
summary: 50.00 的尾零没有信息量，只让数字显复杂
domain: dataviz
scope: [web]
platform: any
severity: P2
detect: scanner
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.111 / Ch.3 Clutter Is Your Enemy!"
    relation: quote
    note: 尾零不携带信息，只增加复杂度
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
轴标签末尾的零没有信息量，只让数字看起来更复杂，应当去掉。

## 为什么
原书：y 轴标签上的尾零是作者最不能忍的一处——它们不携带信息，却让数字显得比实际复杂（p.111）。把带尾零的刻度改成整数，读者不用再处理多余位数。

## 体征
纵轴写着 50.00 / 100.00 / 150.00 / 200.00；小数位对读数没有帮助，只是把标签撑长，斜排或缩字号的问题也跟着来。

## 修复
给刻度格式化函数去掉无意义的小数位：整数量级的刻度直接输出整数，不要在末尾补两位小数。有真实小数需求时统一位数，并在轴标题里说明单位。顺带把月份缩成三个字母，标签就能横排（p.111）。

## 正例反例
正例：纵轴 0 / 50 / 100 / 150 / 200 / 250 / 300，标签横排。
反例：同样的刻度写成 0.00 / 50.00 / 100.00 …，标签挤在一起只能斜排。

## 证据与边界
> "they carry no informative value, and yet make the numbers look more complicated than they are" —— p.111

边界：针对的是尾零，不是所有小数——保留真正有意义的精度不在本条范围内。p.169 还有一处反例：作者为了不让人换算千位，主动保留了 y 轴的零，所以「去尾零」要让位于「不让读者换算」。
