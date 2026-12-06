---
id: RU-LY-08
type: technique
stance: suggestion
title: 窄内容失衡就拆栏，别拉宽
summary: 内容在宽界面里失衡时，拆成多栏比拉宽更合适
domain: layout
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.79 / Ch.3 Layout and Spacing"
    relation: quote
    note: 原书建议拆栏而不是把整块做宽
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
内容在更窄的宽度下表现最好、但在宽界面里显得失衡时，可以把它拆成多栏，而不是单纯把它做宽。

## 为什么
原书说这样既用上了可用空间，又没有牺牲内容本身的最优宽度（p.79–81）。书里举的做法是把辅助文字拆到另一栏，让整块看起来更平衡，而不是把表单拉宽。

## 体征
表单只占左侧三分之一，右侧 800px 一片空白，整页重心明显偏左；或者为了填满右边，把表单拉伸到 900px，标签和输入框之间隔着几百像素。

## 修复
改成两列：表单保持 480–600px 占一列（应用值，非原书），填写说明、提示、示例放进第二列；不要靠加大表单宽度来平衡页面。

## 正例反例
正例：左列表单 520px，右列放填写说明。
反例：把输入框拉到 1000px 宽，只为了填满页面。

## 证据与边界
> "see if you can split it into columns instead of just making it wider" —— p.79

原书的措辞是「看看能不能」（see if you can），是可选手法而非必做。适用前提是内容在窄宽下最优；长文正文、宽表格、需要横向对照的界面本来就需要宽度，不该拆。原书拆的是辅助文字，不是把字段拆成两列。
