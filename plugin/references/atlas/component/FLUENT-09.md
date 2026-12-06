---
id: FLUENT-09
type: principle
stance: suggestion
title: 抽屉里的多步流程要短
summary: 超过两三步，抽屉就该换成页面
domain: component
scope: [web]
platform: fluent
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Drawer / Behavior / Prolonged flows and multi-step tasks"
    relation: quote
    note: 抽屉可多步，但应控制在两三步内
    clause: "Drawer / Behavior / Prolonged flows and multi-step tasks"
    url: "https://fluent2.microsoft.design/components/web/react/core/drawer/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
抽屉可以承载多步任务，但应控制在两三步内；更长或更复杂的流程应换更专注的表面。

## 为什么
原文要求抽屉始终提供与父视图相关的信息和动作。流程一长，人就会脱离父视图，抽屉也就不再是「辅助面」。

## 体征
一个抽屉里连续走到第五步，背后的列表早已看不见；或抽屉里套着完整的多页向导。

## 修复
超过两三步的流程移出 drawer，改成独立页面或分步 dialog；抽屉只留短流程，并保持父视图可见。

## 正例反例
正例：抽屉里两步完成「选人 + 写备注」。反例：抽屉里走完五步开户流程，返回键只能一步步退。

## 证据与边界
> "Drawers allow for multi-step tasks, but should be kept to two to three steps." —— Drawer / Behavior / Prolonged flows and multi-step tasks

边界：原文用 should，不是硬上限；这是 Fluent 的品牌取舍，政府事务流可能直接不用 drawer。
