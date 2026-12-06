---
id: RWD-03
type: rule
stance: suggestion
title: 相对字号 = 目标 ÷ 上下文
summary: px 转 em，除的是所在上下文的字号
domain: typography
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: responsive-web-design
    loc: "p.27 / Ch.2 The Flexible Grid"
    relation: quote
    note: 24px 的标题相对 16px 的上下文 = 1.5em
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
把设计稿的像素字号改写为相对单位时，要用**目标字号除以所在上下文的字号**，而不是把像素值照抄一个单位后缀。

## 为什么
书的算例是：h1 的目标字号 24px，相对它的上下文 16px，得到 24 ÷ 16 = 1.5，也就是 1.5em（p.27）。像素是绝对值，em 是相对值——同一个 `1.5em` 嵌在 14px 的容器里就变成 21px，换算的分母必须取**实际所在的那个上下文**。

## 体征
设计稿 24px 的标题写成 `24em`；嵌套列表每层字号翻倍；同一个类在不同容器里字号不一致且没人说得清为什么。

## 修复
先确认父元素的计算字号，再做除法；标题这类可能被放进不同上下文的元素，改用 `rem`（相对根字号）以避开分母漂移。

## 正例反例
正例：正文 16px 上下文里的 24px 标题 = `1.5em`；改放到 14px 上下文里就用 `rem` 表达。
反例：把 24px 直接写成 `24em`，标题变成 24 倍字号。

## 证据与边界
> "So if we need to express our h1’s target font size (24px) relative to its context (16px), we get: 24 ÷ 16 = 1.5" —— p.27

边界：这条是换算方法，不规定该用 em 还是 rem；`rem` 把分母固定在根元素，正是为了免掉「上下文是谁」这个不确定性。
