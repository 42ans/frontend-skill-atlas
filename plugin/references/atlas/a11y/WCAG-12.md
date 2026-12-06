---
id: WCAG-12
type: rule
stance: constraint
severity: P2
title: 同一功能在各页用同一个名字
summary: 同一件事一会儿叫「搜索」一会儿叫「查找」
domain: a11y
scope: [web]
platform: web
detect: scanner
source_tier: standard
evidence:
  - ref: wcag
    loc: "Understanding / Consistent Identification > Intent of Consistent Identification"
    relation: quote
    note: 目标是让用户跨页认出同一功能
    clause: "SC 3.2.4 Consistent Identification"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification"
  - ref: wcag
    loc: "Understanding / Consistent Identification > Intent of Consistent Identification"
    relation: quote
    note: 标识不一致会让人以为是两件不同的事
    clause: "SC 3.2.4 Consistent Identification"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

在一组页面里重复出现、且功能相同的组件，标识必须一致：可见标签、可访问名称、图标，都算标识的一部分。功能不同但长得像的组件不受这条约束。

## 为什么

这条的收益是复用：在一页学到的「这个按钮是搜索」，到下一页还能直接用（Consistent Identification 的 Benefits）。标识不必逐字相同——规范允许按语境调整，例如分页里「第 4 页」在下一页叫「上一页」，只要用户仍能认出是同一功能。反过来，同一功能换个名字，用户会以为它是另一件事，或者花时间去确认两者是否等价。

## 体征

站内搜索在 A 页叫「Search」、B 页叫「Find」；同一个保存动作在一页用软盘图标、另一页用对勾图标；可见文字都是「搜索」，可访问名一个叫「Search」、一个叫「Find」（后者还撞上 2.5.3 标签与名称不符）；移动端同一个搜索按钮换成只有图标的按钮，可访问名也跟着换了；同一个「上一页」有时叫「上页」有时叫「后退」。

## 修复

给同功能组件一个统一标识来源：同一个组件、同一个文案 key；图标按钮统一图标 + 统一可访问名；响应式换形态时（文字按钮变小图标）保持可访问名不变；语境确实要求不同措辞时，确认用户仍能认出是同一功能。

## 正例反例

正例：全站保存按钮都是同一个图标，可访问名统一为「保存」。
反例：同一搜索功能在不同页面分别叫「搜索」「查找」「检索」，图标也各不相同。

## 证据与边界

> "The intent of this success criterion is to help users recognize components that perform the same functionality whenever they appear within a set of web pages." —— SC 3.2.4 Consistent Identification
> "When components that perform the same functionality are identified differently, users may incorrectly assume that they perform different functions" —— SC 3.2.4 Consistent Identification

边界：只管「重复出现且功能相同」的组件；功能不同但外观相似的（打印收据 / 打印发票）不在范围内，给它们不同名称是好的做法，但不是这条的要求。非功能性内容（同一张插图、同一个装饰）的一致性是规范鼓励而非要求的。同一页面内重复两次的同一组件（页头与页脚各一个搜索按钮）也算在内。标识机制不限：可见文字、可访问名、替代文本、图标都可以，「用什么机制」不是判定对象，「用户能否稳定认出」才是。
