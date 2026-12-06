---
id: WCAG-04
type: rule
stance: constraint
severity: P1
title: 窄到 320 像素时只朝一个方向滚
summary: 400% 缩放后还出现横向滚动条，就是重排失败
domain: a11y
scope: [web]
platform: web
detect: render
source_tier: standard
evidence:
  - ref: wcag
    loc: "Understanding / Reflow > Intent of This Success Criterion"
    relation: quote
    note: 放大文字后不该被迫二维滚动才能读
    clause: "SC 1.4.10 Reflow"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/reflow"
  - ref: wcag
    loc: "Understanding / Reflow > Intent of This Success Criterion"
    relation: quote
    note: 横排内容要能在 320 宽内重排
    clause: "SC 1.4.10 Reflow"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/reflow"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

在相当于 320 CSS 像素宽的视口里（桌面端 400% 缩放），除「必须二维布局」的区块之外，内容必须重排成只需单向滚动；页面级出现横向滚动条本身就是失败信号。

## 为什么

横向滚动会让人逐行来回找行首，丢行，并且同时增加体力与认知负担（Reflow 的 Intent）。规范把「改列、挪位、收起导航」都算作可接受的重排——只要内容还能取到，就不算丢信息。

## 体征

视口窄到 320 时整页出现横向滚动条，正文段落跑到屏幕外；容器写死 960 或 1024 宽，小屏下只能横着看；本该横滚的只有表格，结果连前面的标题、搜索框和后面的分页也跟着被撑出视口；hero 图不设最大宽度，把整页顶宽。

## 修复

让容器宽随视口（最大宽度 100%、宽度自适应），去掉固定像素宽的骨架；多列在窄视口下叠成一列；把必须二维的内容（数据表、地图、代码双栏对比、图表）单独包进自己的横向滚动容器里，让它横滚、页面不横滚；图片与视频给最大宽度约束。

## 正例反例

正例：表格单独包一个横向滚动的容器，其余内容在窄视口里单列排下来，页面没有横向滚动条。
反例：页面骨架写死宽 1024 像素，320 视口下整页左右横滚。

## 证据与边界

> "The intent of this success criterion is to let users enlarge text and other related content without having to scroll in two dimensions to read." —— SC 1.4.10 Reflow
> "This criterion requires non-excepted sections of content that are written in horizontal languages reflow when narrowed to a width equivalent to 320 CSS pixels." —— SC 1.4.10 Reflow

边界：例外只覆盖「为理解或功能必须二维」的那一个区块，它前后的标题、搜索框、分页仍要重排；把表格包进自己的滚动容器是常见解法，页面级滚动条可以被允许，前提是非例外内容只在一个方向滚。320 是规范给的宽度要求，测法可等价（例如半屏窗口再缩放到 400%）；400% 说的是尺寸，不是面积。窄视口里粘性页头挡住的是另一件事——焦点被它遮住这种情况本库暂未立条目，不在本条范围内；锚点跳转被页头压住见 `WEB-02`。
