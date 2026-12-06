---
id: RWD-19
type: rule
stance: suggestion
title: 样式表以移动优先为默认
summary: 先写小屏默认，再用 min-width 逐级增强
domain: layout
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: responsive-web-design
    loc: "p.131 / Ch.5 Becoming Responsive"
    relation: quote
    note: 先把小屏当默认，而不是先做桌面再往下适配
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
样式表应以「移动优先」为默认：先写小屏的基础样式，再用 `min-width` 查询逐级增强；而不是先做桌面布局、再用查询往下压。

## 为什么
书把前者称为更负责任的做法：让样式表一开始就以 mobile first 构建，而不是默认按桌面布局来写（p.131）。往下压（desktop-first）意味着每条小屏规则都在覆盖桌面规则，覆盖链越长越难推理，越容易出现「某条覆盖只在某个宽度生效」的幽灵样式。

## 体征
样式表先有一大段桌面栅格，后半段全是 `max-width` 覆盖；小屏样式里大量 `!important` 与重复声明。

## 修复
基础样式按单列写，用 `min-width` 逐级增加列与装饰；把「小屏不需要」的属性当作增强项而不是待覆盖项。

## 正例反例
正例：默认单列，`min-width: 40em` 起并排两列。
反例：默认三列，再用三个 `max-width` 逐级拆回单列。

## 证据与边界
> "A more responsible approach to responsive design would mean building our stylesheet with “mobile first” in mind, rather than defaulting to a desktop layout." —— p.131

边界：移动优先是**写样式的顺序**，不是产品优先级——桌面用户多的产品同样该这么写，因为它是覆盖链更短的方向。
