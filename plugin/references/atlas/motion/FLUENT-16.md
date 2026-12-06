---
id: FLUENT-16
type: rule
stance: constraint
title: 不确定进度条别在半途硬切
summary: 要切确定态，先走完当前动画周期
domain: motion
scope: [web]
platform: fluent
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Progress bar / Behavior / Determinate and indeterminate"
    relation: quote
    note: 切换确定态要等动画周期结束
    clause: "Progress bar / Behavior / Determinate and indeterminate"
    url: "https://fluent2.microsoft.design/components/web/react/core/progressbar/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不确定进度条不要在半途硬切成确定状态；如果剩余时间很短，先走完当前动画周期再切换。

## 为什么
原文要求剩余时间很短时先完成一个动画周期，并明确不要在中途打断不确定进度条的动画；中途切换会让状态跳变。

## 体征
环形进度条循环到一半，突然停住变成 37% 的静态条；或动画从头开始重播。

## 修复
在动画周期边界切换；剩余时间很短就等这一圈走完，再显示确定进度。

## 正例反例
正例：等当前循环走完，下一圈从确定百分比开始。反例：进度一拿到就立刻打断循环动画，画面跳一下。

## 证据与边界
> "If there’s very little time left, complete an animation cycle before transitioning from the loading state. Don’t interrupt an indeterminate progress bar in the middle of an animation." —— Progress bar / Behavior / Determinate and indeterminate

边界：只约束 indeterminate→determinate 的过渡；错误或取消可以立即中断。原文未给动画周期的具体时长。
