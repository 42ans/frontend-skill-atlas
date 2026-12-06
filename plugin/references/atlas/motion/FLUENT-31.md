---
id: FLUENT-31
type: rule
stance: constraint
title: 动效只动当前操作的那一块
summary: 一个元素在动，别顺手把整屏带着一起动
domain: motion
scope: [web]
platform: fluent
severity: P1
detect: render
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Motion / Focus"
    relation: quote
    note: 动效应局限在聚焦元素上
    clause: "Motion / Focus"
    url: "https://fluent2.microsoft.design/motion/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

动效要限制在当前聚焦的那个元素上。

## 为什么

原文用祈使句 Keep the motion constrained to the element in focus，把动画范围收在单个元素；它没有解释为什么，也没有给判定范围的方法。

## 体征

打开右侧面板时整页内容横向位移；点一个小按钮，整张卡片放大；勾一个选项，列表其余行跟着抖一下；页面滚动位置在动画里被带着走，用户要重新找回刚才读到的地方。

## 修复

只给被操作的元素加过渡（transform/opacity），父容器与相邻元素不加动画；确实需要交代来源时，让新内容自己淡入，别让整页跟着推。动画结束后检查滚动位置有没有被改动。

## 正例反例

正例：点「展开」，只有那张卡片高度与内容变化，周围不动。反例：点卡片后整页向左平移 24px，再弹回来。

## 证据与边界

> "Keep the motion constrained to the element in focus." —— Motion / Focus

边界：原文的 in focus 指键盘焦点还是视觉注意中心，原文没有界定——本条按「用户此刻操作的那个元素」理解（我们的解读）。它也不否定整页级转场：顶层导航之间的过渡不在「元素内」这个射程，那条另见 FLUENT-32。动效该不该存在另见 MOTION-10、MOTION-12。
