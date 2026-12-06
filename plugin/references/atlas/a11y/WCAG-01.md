---
id: WCAG-01
type: rule
stance: constraint
severity: P1
title: 可点目标至少容得下 24×24
summary: 小于 24 像素的图标按钮，手抖的人点不中
domain: a11y
scope: [web]
platform: web
detect: render
source_tier: standard
evidence:
  - ref: wcag
    loc: "Understanding / Target Size (Minimum) > Intent of Target Size (Minimum)"
    relation: quote
    note: 手抖与精细动作受限的人点不中挤在一起的小目标
    clause: "SC 2.5.8 Target Size (Minimum)"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum"
  - ref: wcag
    loc: "Understanding / Target Size (Minimum) > Intent of Target Size (Minimum)"
    relation: quote
    note: 24×24 是工作组权衡后的 AA 下限，不是 44
    clause: "SC 2.5.8 Target Size (Minimum)"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum"
  - ref: about-face-4
    loc: "p.539"
    relation: quote
    note: 触屏目标要大到手指能轻松激活，且不误触相邻项
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

每个可点目标至少要容得下一个 24×24 CSS 像素的方块；装不下时按间距例外处理（见 WCAG-02），但「小到点不中」不能是默认状态。

## 为什么

意图是让目标能被轻易激活，而不是激活到旁边那个（Target Size (Minimum) 的 Intent）。手抖、痉挛、四肢瘫痪，以及用轨迹球、头控、眼控的人，精度都不如鼠标；工作组看过高流量站点的平均目标尺寸后，把 AA 的阈值定在 24×24，而不是 44×44——44 属于 2.5.5（Enhanced，AAA）。

## 体征

一排 16px 高的图标按钮紧挨着，中间没有间隙；移动端表头的「编辑 / 删除」两个 14px 小字按钮相距 2px；点删除却打开了编辑；放大显示或隔着手套操作时几乎必然点错；关闭叉压在卡片右上角的收藏星标上，两者命中区重叠。

## 修复

把**命中区**（不是图标本身）撑到至少 24×24 CSS 像素：给按钮加内边距、把图标按钮的盒撑开，或用一个更大的透明可点盒包住小图标，视觉尺寸保持不变。撑不开就走间距例外（WCAG-02），不要靠「用户会放大页面」——CSS 像素不随缩放变。

## 正例反例

正例：图标仍画 16px，但按钮的盒是 24×24，相邻按钮之间还有可见间隙。
反例：16×16 的关闭叉与 16×16 的设置齿轮贴在一起，命中区互不重叠地各占一半像素。

## 证据与边界

> "Users with dexterity limitations and those who have difficulty with fine motor movement find it difficult to accurately activate small targets when there are other targets that are too close." —— SC 2.5.8 Target Size (Minimum)
> "the Working Group settled on the smaller measure of 24 by 24 CSS pixels" —— SC 2.5.8 Target Size (Minimum)
> "require onscreen objects to be large enough that they can be activated easily with fingers" —— p.539

边界：24×24 是 AA 的下限，不是舒适尺寸；规范自己说仍然可能存在又小又难点、却满足本条的目标（只要不跟相邻目标挤在一起），也仍然鼓励至少满足尺寸本身。行内链接、UA 默认控件（未改尺寸的日期选择器、滚动条）、有等效控件、以及「尺寸即信息」的目标（地图图钉、密集可视化、按法规复刻的纸质表单）在例外之列。与 2.5.5（Enhanced，44×44）是同一要求的两档阈值，不同时按同一条判定。
可检测性：需真渲染——命中区是排出来的尺寸，`render-check 脚本` 量每个可点元素的 getBoundingClientRect。
