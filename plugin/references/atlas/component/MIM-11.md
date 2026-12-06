---
id: MIM-11
type: rule
stance: constraint
title: 模式必须有显眼的持续反馈
summary: 别让用户自己记着现在是编辑还是预览
domain: component
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: designing-with-the-mind-in-mind
    loc: "Ch.12 / Our Attention is Limited; Our Memory is Imperfect"
    relation: quote
    note: 要么避开模式，要么给出强反馈
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
尽量不要有模式；如果必须有（编辑/预览、多选、批量操作、危险操作确认），就要在界面上持续、醒目地显示当前处于哪个模式。

## 为什么
书引用的是通用准则：因为模式错误这个问题，很多界面设计准则说要么避免模式，要么对系统当前处于哪个模式提供强反馈（Ch.12）。用户不会记住「我现在在多选态」——他记住的是屏幕的样子；模式一旦不可见，动作就会按错的那套解释执行。

## 体征
进入批量选择后毫无提示，点一下变成选中而不是打开；预览态与编辑态看起来一样；危险操作确认只是一个普通按钮，按下后整页变红。

## 修复
模式状态用持续可见的条带、边框或标题声明（「编辑中」「已选 3 项」），配上退出入口；模式越危险，越要在动作前显眼。

## 正例反例
正例：顶部出现「已选 3 项 · 取消选择」条，背景变为选区样式。
反例：点了「批量」后界面无变化，用户继续按单击的习惯操作。

## 证据与边界
> "Because of the problem of mode errors, many user-interface design guidelines say to either avoid modes or provide strong feedback about which mode the system is in." —— Ch.12 / Our Attention is Limited; Our Memory is Imperfect

边界：这条的前提是**必须有模式**；能做成无模式的（直接操作 + 撤销）优先去模式——见 `UNDO-03`。
