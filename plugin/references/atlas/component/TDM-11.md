---
id: TDM-11
type: rule
stance: constraint
title: 边界只给真正可点的元素
summary: 有框就是可点，这个预期不能骗人
domain: component
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: touch-design-for-mobile-interfaces
    loc: "p.236 / Ch.10 People Only Touch What They See"
    relation: quote
    note: 有边界的被读作可选，无边界的被读作信息
review: unreviewed
modality_check: 原文是 people「generally」perceive（通常会被这样读），不是绝对；本库记为约束，指「不要给纯信息加可点式的边界」，理由是这条预期一旦被反复违背，真按钮也会被怀疑。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
只给真正可点的元素加边框或卡片式边界。纯信息不要框起来——用户会把「有边界」读成「可点」。

## 为什么
书的结论是知觉层面的：人们通常把有边界的条目读作可选中，把无边界的读作不可选中的信息（p.236）。所以边框不是纯装饰，它是一句承诺；点不开就是在消耗用户对「框」这个信号的信任，之后真按钮也会被怀疑。

## 体征
信息提示块用了和按钮一样的描边与圆角；卡片里的纯文字区块带边框却不可点；用户对着提示框点了好几次。

## 修复
可点元素用边界 + 可点语义（真按钮或链接）；纯信息块改用背景色块、留白或无边框排版来区分；确实需要整块可点的信息卡，就把它做成真按钮。

## 正例反例
正例：提示条用淡底色、无描边；按钮才有描边与按下态。
反例：一张灰色提示卡加了描边与阴影，点上去毫无反应。

## 证据与边界
> "people generally perceive bound items as selectable, and unbound items as unselectable information." —— p.236

边界：这条依赖视觉线索的**一致性**——若产品里所有卡片都不可点、也从不加按下态，用户会学习到「卡片只是分组」。一旦混用，代价立刻回来。
