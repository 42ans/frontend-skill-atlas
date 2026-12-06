---
id: WCAG-02
type: rule
stance: constraint
severity: P2
title: 欠尺寸目标靠圆形间距隔开
summary: 装不下 24 像素方块时，用净距把误触隔开
domain: a11y
scope: [web]
platform: web
detect: render
source_tier: standard
evidence:
  - ref: wcag
    loc: "Understanding / Target Size (Minimum) > Spacing"
    relation: quote
    note: 欠尺寸目标用 24 直径圆判定是否与邻目标相交
    clause: "SC 2.5.8 Target Size (Minimum)"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum"
  - ref: wcag
    loc: "Understanding / Target Size (Minimum) > Exceptions"
    relation: quote
    note: 正文里的行内链接不受尺寸约束
    clause: "SC 2.5.8 Target Size (Minimum)"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

目标小于 24×24 时，以它外接盒的中心画一个直径 24 CSS 像素的圆，这个圆不能与相邻目标、也不能与相邻欠尺寸目标的圆相交；正文中的行内链接不参与这条判定。

## 为什么

判据是几何的：触摸屏和指针设备本身就按「离触点最近的目标」取目标，所以足够的净距与足够的尺寸效果相当（Spacing 一节）。圆一旦交叠，误触概率就回到未处理的状态——从目标尺寸看不出问题，但触点会落到邻目标上。

## 体征

标签里的删除叉贴在本体边缘，叉的判定圆压进标签本体；两行 16px 高的小按钮行距只有 1px，上下两行的圆互相交叠；表格行链接右边挂着两个操作图标，图标圆与行链接相接，点行链接却触发了删除；图标之间靠视觉留白骗过了眼睛，几何上仍相交。

## 修复

按「圆不相交」重排：让欠尺寸目标与邻目标之间留出足够净距，使那个判定圆放得下（两排图标之间把行距撑开，或把图标间距加大）；或者把其中一个目标做成不小于 24×24，使其退出欠尺寸判定。不要用负外边距、伪元素叠层去缩小视觉间隙——判定看的是命中区。

## 正例反例

正例：20×20 的图标按钮之间留 4px 净距，判定圆互不相交。
反例：20×20 的图标按钮紧贴成组，判定圆两两相交。

## 证据与边界

> "we check that the 24 CSS pixel diameter circle of the target does not intersect another target or the circle of any other adjacent undersized targets" —— SC 2.5.8 Target Size (Minimum)
> "The success criterion does not apply to inline targets in sentences" —— SC 2.5.8 Target Size (Minimum)

边界：间距只能降低误触，不能补救「太小看不清、点不中」，规范在例外里仍建议尽量满足尺寸本身；被用户交互浮层（下拉、弹窗、cookie 横幅）临时遮住的目标在遮住期间不判，但浮层里的目标照样判。行内链接例外是因为文字重排让人无法预知链接之间的相对位置，此时行高比尺寸重要。放大页面不能算满足——CSS 像素尺寸不随缩放改变。
可检测性：需真渲染——判定圆是几何关系，`render-check 脚本` 按外接盒中心画半径 12 的圆再判是否相交。
