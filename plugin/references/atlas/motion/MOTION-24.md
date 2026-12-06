---
id: MOTION-24
type: rule
stance: constraint
title: 加载顺序不能倒置
summary: 只许看到「加载中→已加载」，不许露出未加载
domain: motion
scope: []
platform: any
severity: P2
detect: render
source_tier: book
evidence:
  - ref: animation-at-work
    loc: "p.66"
    relation: quote
    note: 状态顺序由加载态遮蔽空内容来保证
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
用户只应该看到「加载中 → 已加载」这个顺序，未加载的空白状态一次都不能露出来。

## 为什么
状态错序会制造一次「这里本来是空的」的错误结论，随后又被内容推翻——这是两次判断，不是一次等待。用加载态先把空内容的坑占住，顺序就不会错。见 p.66。

## 体征
页面打开先闪一下空表格，再出现骨架与数据；同一屏里既有「暂无数据」又有加载指示；图片位先塌陷后把下面的内容顶下去。

## 修复
默认渲染加载态，数据到位后替换；给内容块预留尺寸，避免占位与内容之间跳动；空态只在「已加载且确实为空」时出现。

## 正例反例
正例：首屏先出与内容同尺寸的骨架，数据到了就地换上。
反例：先渲染空列表，请求回来再整块替换，用户看到两次布局变化。

## 证据与边界
> "We must ensure that users always see loaded states in the correct order—loading to loaded—and never see the unloaded state." —— p.66

边界：原文只要求顺序，没有规定加载态长什么样。骨架屏还是转圈、要不要配文案，是设计选择，不是这条的结论。
