---
id: FLUENT-32
type: rule
stance: constraint
title: 换区用淡变，别让整屏滑移
summary: 整屏滑进滑出只让内容一直晃，淡变更快收住
domain: motion
scope: [web]
platform: fluent
severity: P2
detect: render
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Motion / Top level"
    relation: quote
    note: 顶层导航用快速淡变替代滑动进出
    clause: "Motion / Top level"
    url: "https://fluent2.microsoft.design/motion/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

界面元素进出屏幕时，用快速的淡变过渡，而不是让它们滑动着移出和移入。

## 为什么

原文把两种做法摆在一起取舍：use a quick fade ... instead of moving or sliding UI elements around on and off the screen。这句话被编在 Motion / Top level 一节（引文本身只给了做法对比）；它没有说明理由，也没有给时长。

## 体征

点顶部导航，整个页面从右往左推过去，回来时反向推回；连续点两个导航项，两段位移叠在一起；内容一直处于滑动中就位的过程中，用户得等它停稳才敢读。

## 修复

把顶层区块的进出改成透明度过渡：旧的淡出、新的淡入，时长压短（具体数值未在原文，属应用值）。位移留给层级内部（例如从列表进详情），别再叠到顶层。

## 正例反例

正例：点顶部的「报表」，当前内容淡出、报表内容淡入，页面不发生横向位移。反例：点「报表」后整屏从左侧滑入，返回时再滑回去。

## 证据与边界

> "use a quick fade transition instead of moving or sliding UI elements around on and off the screen" —— Motion / Top level

边界：原文限定在顶层导航（top level navigation）这个层级，没有否定层级内部的位移转场——列表进详情、向导下一步仍可用位移。它只说 quick，没给毫秒数，本条不补。时长梯度的通用做法见 MOTION-01 到 MOTION-05，缓动曲线见 MOTION-08。
