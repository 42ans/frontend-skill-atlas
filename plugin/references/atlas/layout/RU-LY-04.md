---
id: RU-LY-04
type: pattern
stance: suggestion
title: 侧栏用固定宽度，主内容吃掉剩余
summary: 侧栏按内容定固定宽，比按比例分配更稳
domain: layout
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.86 / Ch.3 Layout and Spacing"
    relation: quote
    note: 原书建议侧栏固定宽、主内容区自适应
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
在很多情况下，给侧栏一个按内容优化过的固定宽度，比给它一个相对宽度更合理。

## 为什么
原书给的因果是：用比例宽度时，屏幕变宽侧栏也跟着变宽，占掉本来可以给主内容的空间；屏幕变窄时侧栏又会缩到低于它的最小合理宽度，导致文字折行或截断（p.86）。

## 体征
窗口拉宽时侧栏跟着变宽，导航项之间出现大片空白；窗口收窄到 900px 时侧栏里的文字开始折行，或者被省略号截断。同一套界面在 1280px 和 1920px 下侧栏比例一样、内容密度完全不同。

## 修复
侧栏写固定宽 + 不参与伸缩：width: 264px（应用值，非原书；按最长导航项定）、flex: none；主内容 flex: 1 并加 min-width: 0；去掉 3/12 列宽这类比例写法。

## 正例反例
正例：侧栏 264px 固定，主内容吃掉剩余宽度，并在内部自己排布。
反例：侧栏 25%、主内容 75%，2560px 屏上侧栏变成 640px 的空旷长条。

## 证据与边界
> "it makes much more sense to give the sidebar a fixed width that’s optimized for its contents" —— p.86

原书的措辞是「很多情况下」，不是总是：侧栏内容本身就需要随视口伸缩时（可折叠图标栏、可拖拽调整宽度的面板），固定宽不是答案。原书同时指出主内容区可以在内部继续用栅格。
