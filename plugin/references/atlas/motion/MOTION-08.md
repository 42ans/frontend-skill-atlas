---
id: MOTION-08
type: pattern
stance: suggestion
title: 入场用 ease-out
summary: 入场动效用起步快、收尾减速的 ease-out 系
domain: motion
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: designing-interface-animation
    loc: "p.41 / Ch.2 Easing Curves"
    relation: quote
    note: 曲线的形状判据与 ease-out 族别
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
起步快、临近结束才减速的 ease-out 曲线，适合入场类动效。

## 为什么
书用曲线形状判断族别：平缓段变化慢、陡峭段变化快，前端快后端慢即 ease-out 系（p.41）；缓动又是物体情绪与性格最大的指示器（p.39），所以入场用哪条曲线，决定了元素「怎么出现」。书自己的原型示例里，表单入场用的就是 0.30 秒的 Ease Out（p.217）。

## 体征
入场用 ease-in：元素先慢悠悠挪出来，最后猛一下贴到位，看起来像被弹出去而不是滑进来；或者用 linear，出现过程没有起落。

## 修复
把离屏进入视野的动效（模态、抽屉、toast、下拉）的缓动从 ease-in / linear 改成 ease-out 系；出场方向是否也用它，按场景另定。

## 正例反例
正例：模态 350ms ease-out，快速滑入后稳稳停住。
反例：同一个模态用 ease-in，先磨蹭再撞到位。

## 证据与边界
> "the curve above indicates an animation that starts quickly and slows down as it reaches the end of the animation" —— p.41
> "That also means it’s a variation of ease-out style easing." —— p.41

边界：书没有写出「入场一律 ease-out」的成文规则；这条是把 p.41 的曲线判读与 p.217 的原型示例合起来读的结果。出场动效、以及需要「加速离开」的动效该用哪一族，原书未讨论。
