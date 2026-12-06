---
id: MOTION-20
type: rule
stance: suggestion
title: 过渡要一次交代三个方位
summary: 从哪来、要去哪、现在在哪，一次给全
domain: motion
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: animation-at-work
    loc: "p.25"
    relation: quote
    note: 任务流与信息架构位置切换时的过渡目标
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
在任务流步骤之间、或信息架构层级之间切换时，过渡动画应当一次给出三个方位：用户从哪来、要去哪、此刻在哪。

## 为什么
层级跳转的真正成本是「重新定位」。一个过渡若能同时承载这三件事，用户就不必在到达后重新建图。见 p.25——这是书对过渡的期待，不是一个动画技巧清单。

## 体征
从列表进详情再返回，列表滚回顶部、筛选条件丢了，用户不知道自己是否还在原来那一支；面包屑与动效方向互相矛盾（动画向左、层级却在上）。

## 修复
过渡同时带出原位置与目标位置（共享元素或方向一致位移），返回时复原离开时的状态（滚动、筛选、展开）；深度浅的层级只交代去向即可。

## 正例反例
正例：卡片原位放大成详情页，返回时缩回原卡片，列表位置不变。
反例：详情从右侧推入、返回却从底部弹出，方向与层级关系无关。

## 证据与边界
> "Using a transition between changes in task flow or locations in information architecture ideally reinforces where the user has been, where they are going, and where they are now in one fell swoop." —— p.25

边界：原文用 ideally，说明这是理想而不是硬指标；层级只有一层时硬凑「从哪来」反而多此一举。
