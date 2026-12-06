---
id: MOTION-26
type: rule
stance: constraint
title: 位移走弧线，别用直线补间
summary: 直线插值的中间帧会把动作的要害全部丢掉
domain: motion
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: the-illusion-of-life
    loc: "p.67 / The Principles of Animation"
    relation: quote
    note: 直线补间会杀掉动作的本质
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
两个位置之间的位移不要用直线插值补间走完，路径要带弧度。走直线的中间帧把动作的要害全部杀掉了。

## 为什么
书对直线补间的说法很重：用直线中间帧画出来的动作，会「完全杀掉动作的本质」（p.67）。原因是人手与物体在真实运动里从不走直线——起点与终点之间总有弧、有重心的偏移；补成直线，读出来的就是机械装置在滑动。

## 体征
图标从角落飞到右上角，一路匀速直线；卡片重排时每一项笔直平移；拖拽松手后元素沿对角线直直吸过去。

## 修复
位移路径改为带弧的曲线（二维动画里的弧线补间，CSS 里用多段关键帧或带弧的路径），并让起止点的方向与运动方向一致；只有透明度、颜色这类没有路径的变化不受此限。

## 正例反例
正例：加入购物车的商品沿弧线飞入购物车，起点切线朝上、终点切线朝下。
反例：下拉刷新后列表项笔直地向上平移归位。

## 证据与边界
> "Drawings made as straight inbetweens completely kill the essence of the action." —— p.67

边界：书反对的是「直线中间帧」这种画法，不是反对短距离位移。距离很短、肉眼分辨不出弧度时，直线与弧线的差别已经低于可辨阈值，不必为此加复杂度。
