---
id: MOTION-25
type: rule
stance: suggestion
title: 状态改变前先给预备
summary: 方向相反的短暂预备，让人提前预期这次变化
domain: motion
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-illusion-of-life
    loc: "p.56 / The Principles of Animation"
    relation: quote
    note: 跑之前先下蹲，是一个反方向的预备
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
元素要改变状态之前，先给一个方向相反的短暂预备：按下前先微抬、弹出前先压缩、向右飞入前先向左带一点。用户在变化发生之前就先预期到了它。

## 为什么
书把它当成动画的第一条组织原则：人起跑前会先下蹲蓄势，或反向后撤、抬肩抬腿，把自己「瞄向」下一个动作的位置（p.56）。预备的作用不是装饰，是把「接下来会发生什么」提前交给观众，动作因此可读而不是突兀。

## 体征
按钮按下瞬间没有任何前置变化，直接跳成按下态；卡片从无到有地在原位淡出，用户第一眼没反应过来这里多了东西。

## 修复
给有明显触发点的变化加一帧反向预备：按下前微抬、弹出前压缩、入场前先反向带一点。预备必须方向明确、幅度可见——书里强调过，微妙的预备等于没有预备（p.99）。

## 正例反例
正例：抽屉打开前先向内压一压再滑出，用户知道它要从这边来。
反例：点了按钮，界面毫无前置变化地整块换掉。

## 证据与边界
> "Before a man runs, he crouches low, gathering himself like a spring, or, the reverse, he draws back in the opposite direction, raising his shoulders and one leg, as he aims himself at the place of the next activity." —— p.56

边界：这是动画原则的转用，书讲的是手绘角色，不是界面。必须即时跟手的操作（拖拽、滑块、光标跟随）不该插入预备帧——那会变成延迟。
