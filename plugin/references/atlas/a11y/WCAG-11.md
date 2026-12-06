---
id: WCAG-11
type: rule
stance: constraint
severity: P2
title: 重复出现的导航，相对顺序要一致
summary: 导航项换页就换先后，等于每次都要重新建地图
domain: a11y
scope: [web]
platform: web
detect: scanner
source_tier: standard
evidence:
  - ref: wcag
    loc: "Understanding / Consistent Navigation > Intent of Consistent Navigation"
    relation: quote
    note: 意图是让重复内容的视觉与源码顺序一致
    clause: "SC 3.2.3 Consistent Navigation"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation"
  - ref: wcag
    loc: "Understanding / Consistent Navigation > Intent of Consistent Navigation"
    relation: quote
    note: 顺序听读的人尤其依赖导航在固定位置出现
    clause: "SC 3.2.3 Consistent Navigation"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

在一组页面里重复出现的导航机制（主导航、页脚链接组、搜索、跳过链接），每次出现时的**相对顺序**必须相同；某项可以隐藏或按需展开，但插入、删除不能把其余部分的先后打乱。

## 为什么

低视力用屏幕放大的人靠视觉线索和页面边界找重复内容；读屏用户是顺序听下来的，顺序一变就得重新建立地图。规范的意图段直接写了两件事：视觉布局与源码顺序都要一致。判的是「相对顺序」，不是像素位置——这正是它和「同类页面布局一致」（A11Y-03）的分工。

## 体征

首页导航是「产品 / 价格 / 文档 / 博客」，进文档页变成「文档 / 产品 / 价格 / 博客」；搜索框一会儿在右上、一会儿掉到页脚最后一行；跳过链接只在部分模板里存在，或者被塞到导航后面；页脚法务链接组的顺序按栏目变；移动端把导航项重排成按热度排序。

## 修复

把重复的导航机制抽成一个组件或模板，跨页面复用同一段源码顺序；需要按断点收起时，收起的是整组，不要在中间插入新的顺序变化；把顺序写进组件契约（谁在谁前面），别让每个页面模板自己排。

## 正例反例

正例：所有页面都是「logo → 主导航 → 搜索 → 页脚链接组」同一顺序。
反例：A 页搜索在主导航前、B 页搜索在页脚最后一行。

## 证据与边界

> "The intent of this success criterion is to encourage the use of consistent visual layout and source order for users who interact with repeated content within a set of web pages" —— SC 3.2.3 Consistent Navigation
> "benefit from having navigational mechanisms occur in a consistent order relative to the overall source order and structure of the page" —— SC 3.2.3 Consistent Navigation

边界：「同一顺序」不禁止次级导航、子菜单、侧栏块——它们可以存在，只是重复部分之间的先后不能变。用户自己的偏好（扩展、UA 适配、切到无障碍模式）造成的顺序变化不算违规。与 A11Y-03 的区别：那条讲同类页面**内容区域**的位置固定（便于记忆），这条讲**重复导航机制**的相对顺序；两条可以同时成立，也可能只犯其中一条。
