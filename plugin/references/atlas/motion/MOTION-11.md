---
id: MOTION-11
type: rule
stance: suggestion
title: 没目的就删或重设计
summary: 盘点时找不到目的，考虑删掉或重设计
domain: motion
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: designing-interface-animation
    loc: "p.179 / Evaluate Your Existing Animation's Purpose"
    relation: quote
    note: 审计时写不出目的的处理方式
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
盘点现有动效时，找不到可定义目的的那一条，应当考虑删掉，或者重新设计到有明确目的。

## 为什么
书把动效审计当成成组评估的手段（p.176），评估目的那一步写得很直接：写不出目的就考虑消除或重设计（p.179）。删掉一条没有目的的动效通常不会让界面变难懂——这正是检验办法本身。

## 体征
动效清单里堆着「页面加载时元素逐个淡入」「卡片无端浮起」，问到目的只能回答「比较有设计感」；删掉之后没人发现少了什么。

## 修复
对每条动效写一句目的；写不出的先标为候选删除，删掉后回看这一屏是否变难懂——没变难懂就保持删除，变难懂了说明它的目的其实是连续性或因果，那就把它重设计到能说出目的。

## 正例反例
正例：删掉无目的的卡片浮动后页面没变难懂，删除保留。
反例：把所有「说不出目的」的动效一律删掉，连带删掉了承担层级关系的转场。

## 证据与边界
> "If there’s no definable purpose for an animation to be there, consider eliminating or redesigning it" —— p.179

边界：书用的是 consider（考虑），不是「一律删」。有些动效的目的就是品牌表达，这类不该因为不解决功能问题而被清掉（p.63）。
