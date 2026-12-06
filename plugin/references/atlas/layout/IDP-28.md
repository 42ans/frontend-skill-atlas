---
id: IDP-28
type: rule
stance: suggestion
title: 移动视口导航排成单列
summary: 移动端导航项一行一个，竖着排
domain: layout
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.179"
    relation: quote
    note: 移动视口导航宜单列竖排
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
移动视口下，导航项宜排成一列，一行一个链接。

## 为什么
原书未展开；笔记只记了这条推荐做法。

## 体征
手机宽度下，五个导航项挤在一排，第三项折成两行把顶栏撑高，每一项的可点宽度只比文字宽一点。

## 修复
把移动端导航从「横向一排链接」改成「展开后的单列列表」：每项占满整行、行高至少 44px（应用值，非原书），整行可点。

## 正例反例
正例：菜单展开后一列五项，整行可点；反例：五个主导航项硬塞进手机顶栏的一行里。

## 证据与边界
> "I would recommend mobile viewports display navigation items in a single vertical column" —— p.179

边界：原文是 recommend（推荐），且限定移动视口；桌面宽屏的横向导航不受影响。只有两三个短标签、点击区域也够大时，横排并不违反这条。
