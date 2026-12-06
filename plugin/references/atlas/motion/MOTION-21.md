---
id: MOTION-21
type: rule
stance: suggestion
title: 补充内容先看用户视线在哪
summary: 提示浮层出现在视线外，光加动画不够
domain: motion
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: animation-at-work
    loc: "p.26"
    relation: quote
    note: 补充内容的入场动画要服从视线锥
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
提示、下拉、浮层这类补充内容出现时，先判断用户此刻的视线是否落在出现的位置。落在，动画只需顺滑；不在，动画再加也看不见，必须另想办法把注意力引过去。

## 为什么
补充内容不改变主任务，用户不会为它抬一次头。书用「视线锥」来说明这件事：贴着光标的 tooltip 会被直接看到，而平板侧边的 alert 得先把视线引过去才行。见 p.26。

## 体征
光标停在输入框里，校验错误出现在表单顶部；手机键盘弹起后，提示被推到屏外；浮层在屏幕边角出现，用户直到移动鼠标才发现。

## 修复
优先就近出现；必须离开焦点位置时，配一个能带动视线的线索（从出现处的方向位移、短暂的对比变化、与触发点的连线），而不是只加一个淡入。

## 正例反例
正例：密码强度提示紧贴输入框下方出现，视线不动就能看到。
反例：保存成功只在校验区角落出现一行小字，用户以为没保存。

## 证据与边界
> "Remember that these animations need to respect the user’s Cone of Vision" —— p.26

边界：视线锥是书用来解释注意力的概念，没有给出可施工的角度或范围——不要编数值。这条管的是补充内容的位置与引导，不改变 MOTION-17 的幅度判断。
