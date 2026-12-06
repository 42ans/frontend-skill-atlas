---
id: MIM-07
type: rule
stance: constraint
title: 闪烁提醒不超过半秒
summary: 抖动提示要短促，循环闪烁变成骚扰
domain: component
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: designing-with-the-mind-in-mind
    loc: "Ch.10 / Our Peripheral Vision is Poor"
    relation: quote
    note: 抖动或闪烁要短，约四分之一到半秒
review: unreviewed
modality_check: 原文用 should be brief（应当短促），后紧跟 no longer；本库记为约束，指「不得持续循环闪烁」，时长按原文的四分之一到半秒。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
用抖动或闪烁把注意力拉回某处时必须短促：约四分之一到半秒即止，绝不能让动效持续循环。

## 为什么
书给的是时长口径：如果要用抖动或闪烁，就应当短——大约四分之一到半秒，不能再长（Ch.10）。短促的动作借的是外周视觉的注意捕获；一旦拉长成循环，它就从「提醒」变成「干扰」，用户要么关掉页面要么学会无视它。

## 体征
校验失败的红框一直脉冲；角标不停跳动直到修正；错误提示循环闪烁。

## 修复
一次短促的动作（约半秒内结束），随后转为静止的强对比标记；用户处理后立即停止。

## 正例反例
正例：提交失败时按钮抖一下，随即静止并显示错误文案。
反例：错误字段持续闪烁直到用户改完。

## 证据与边界
> "Therefore, if wiggling or blinking is used, it should be brief—it should last about a quarter- to a half-second, no longer." —— Ch.10 / Our Peripheral Vision is Poor

边界：这与 `MOTION-14`（屏幕闪烁不超过每秒三次）是同一条限制的两个侧面：一个限**单次时长**，一个限**频率**——两条都要满足。
