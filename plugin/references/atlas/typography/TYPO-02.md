---
id: TYPO-02
type: rule
stance: constraint
title: 行高写成无单位数值
summary: line-height 不带单位：带单位的值会随级联叠加，把行距带偏
domain: typography
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: on-web-typography
    loc: "p.100 / Ch.5 Measure and line-height"
    relation: quote
    note: 带单位的行高会因级联变乱，故省略单位
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

行高写成不带单位的数值。带单位的行高会先按当前元素的字号算成一个长度，再把那个固定长度作为继承值往下传，子元素的行距就跟着级联走样。

## 为什么

原书的因果就是 CSS 的级联：带单位的 line-height 会算成一个长度继承下去，值会「变乱」；无单位值不预先算成长度，每个元素按自己的字号重新乘。

## 体征

`body { line-height: 24px }` 下面既挂 13px 的注释又挂 32px 的标题：注释的行距被撑开，标题的行距被压扁到字挤在一起。浏览器放大或改字号时行高纹丝不动，只改字号的那一档立刻崩。

## 修复

把 `line-height` 的 px / % / em 改成无单位数值：`line-height: 24px` → `line-height: 1.5`，`line-height: 150%` 也改成 1.5。（1.5 为应用值，非原书；正文 1.5–1.6、小字略高、大标题 1.1–1.2 那一组分档请另按字号定。）只有确需与字号无关的固定行距（单行按钮定高之类）才保留 px。

## 正例反例

- 正例：`body { line-height: 1.6 }`，40px 的标题继承 1.6 后在标题规则里单独覆盖成 1.1。
- 反例：`body { line-height: 24px }`，32px 的标题行高只剩 24px，两行标题叠在一起。

## 证据与边界

> "It’s best to omit units for line-height, as its values can get messy by dint of CSS’s cascading properties" —— p.100

原书用的是「最好」（It's best），不是禁令；它同时说具体行高要按字体与字号试出来（p.100），所以这条只管单位形态、不管数值。固定高度的单行控件、图标按钮里用 px 行高是对的，别机械全局替换。
