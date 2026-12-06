---
id: MOTION-07
type: principle
stance: suggestion
title: ease-in-out 是自然的默认
summary: 慢入慢出在数字工具里就是 ease-in-out 变体
domain: motion
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: designing-interface-animation
    loc: "p.54 / Slow In and Slow Out"
    relation: quote
    note: 慢入慢出对应各种 ease-in-out 变体
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
慢入慢出在数字工具里就对应各种 ease-in-out 变体，这也是界面动效最自然的默认形态。

## 为什么
书把慢入慢出定义为最贴近真实物体运动的速度分布：起步加速、中段最快、末段减速（p.54）；匀速的动作则显得 mechanical and lacking life。数字工具里不必逐帧画，任何形状相近的曲线都算这一族——`ease-in-out` 关键字只是其中一条。

## 体征
整站动效只有 linear，或者入场用 ease-in 之后突然停住：起步慢悠悠、收尾「啪」一下贴到位。另一种错法是所有动效手搓同一条 cubic-bezier，把缓动退化成一个常量。

## 修复
先给项目定一条 ease-in-out 系的默认曲线（CSS 关键字或同形状的自定义曲线），位移与状态切换默认套它；需要性格的地方（警示、活泼）再换成别的族。

## 正例反例
正例：抽屉、模态、toast 共用一条 ease-in-out 默认曲线，各自时长不同。
反例：所有动效都写 `linear`，或者每条动效各写一条互不相干的贝塞尔。

## 证据与边界
> "With digital tools, slow in and slow out equates to variations of ease-in-out easing" —— p.54

边界：书紧接着说明，这不等于每条动效都得用同一条 ease-in-out：加速与减速的速率可以差很多，元素也可能离屏收尾、看不到完整运动（p.55）。默认同一族，不等于每条同一个值。
