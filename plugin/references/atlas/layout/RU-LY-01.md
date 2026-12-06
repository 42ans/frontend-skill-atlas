---
id: RU-LY-01
type: principle
stance: suggestion
title: 视觉层级是元素之间的重要性排序
summary: 层级不是装饰，是元素显得谁更重要的相对顺序
domain: layout
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.36 / Ch.2 Hierarchy is Everything"
    relation: quote
    note: 原书把视觉层级定义为元素间的相对重要性
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
视觉层级指的是界面里的元素彼此之间「显得有多重要」的相对关系。

## 为什么
原书认为这是让界面显得「被设计过」最有效的工具；当一切都在争注意力时，界面会显得嘈杂、看不出什么才重要（p.36）。

## 体征
眯起眼看（或把缩略图看小），找不到落点：标题、正文、次要说明同字号同灰度；一排卡片每张都同样大、同样重；导航项和页面标题一样抢眼。

## 修复
先定这一屏**最重要的那一两个元素**，把其余元素降一档：字号降一级或颜色降一级（更浅的灰），不要靠给主角加装饰来拉开差距。降完再看缩略图，确认视线有明确的落点。

## 正例反例
正例：页面标题是唯一的大号深色字，其余说明文字统一用次要灰。
反例：每个区块标题都 24px 加粗，用户不知道该先读哪一块。

## 证据与边界
> "Visual hierarchy refers to how important the elements in an interface appear in relation to one another" —— p.36

这条只描述「重要性排序」本身，不指定用哪种手段实现（字号、字重、颜色、留白都可以）。单元素页面（如纯 404 页、单按钮确认页）没有层级问题，不适用。

**以下是我们的归纳，不是原书原话**：p.37 那组对照图里配色、字体选择、版式都没改，只调整了强调与弱化，结果立刻好看得多；我据此归纳出「层级是独立于风格的一层」。这条解读只用来解释上面的定义，不作为断言，也不要求原书为它背书。
