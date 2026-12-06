---
id: MOTION-06
type: principle
stance: suggestion
title: linear 读作机械，不传递物体信息
summary: 匀速的 linear 读起来机械，看不出重量与受力
domain: motion
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: designing-interface-animation
    loc: "p.39 / Ch.2 Timing and Spacing"
    relation: quote
    note: 匀速方块显得机械，信息量低
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
全程匀速的 linear 缓动看起来机械，几乎不传递关于物体本身的任何信息。

## 为什么
书用两个方块的对照说明：真实物体起步加速、中段最快、末段减速，而 linear 从起点到终点速度不变，因此「开始和结束都很突然」（p.39）。它读不出重量，也读不出有什么力在作用，所以同样的位移，linear 那一版看上去更像机械装置。

## 体征
下拉菜单、抽屉、模态清一色 `linear`：开合像机械臂平移，到终点硬停；一组元素同时 linear 移动时，整屏像传送带。

## 修复
把位移类动效的 `linear` 换成一条慢入慢出型曲线（`ease-in-out` 或同形状的自定义曲线，见 MOTION-07）；确实想保留匀速的地方，先确认它是不是持续/循环类运动，而不是一次性的位置变化。

## 正例反例
正例：卡片移动 300ms 用 ease-in-out，起落都有缓冲。
反例：`transition: transform 300ms linear`，移动开始和结束都是硬切。

## 证据与边界
> "The bottom square, with its linear easing, looks more mechanical and offers little information about the object itself." —— p.39

边界：书只论证了 linear 读起来机械，没有讨论「持续/循环类动效（加载旋转、匀速跑马灯）用 linear 是合理的」这个例外——那是应用判断，不是原书内容。本条不主张无条件禁掉 linear。
