---
id: FLUENT-22
type: rule
stance: suggestion
title: 需要持续注意的状态别用自动消失的提示
summary: 页面级状态用 MessageBar，别交给会消失的 toast
domain: component
scope: [web]
platform: web
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Message bar / Message bar Preview"
    relation: quote
    note: 该页把时间敏感、来自别处的通知划给 toast，其余页面状态留给 MessageBar
    clause: "Fluent 2 — MessageBar"
    url: "https://fluent2.microsoft.design/components/web/react/core/messagebar/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
页面级的活动或状态信息用 MessageBar 承载；只有时间敏感、且来自别处的通知，才交给会自动消失的 toast。

## 为什么
规范说 message bar 告知整个应用或当前页面的状态。只有信息时间敏感、又来自别处时，才改用 toast 通知。

## 体征
断网状态只在 toast 里闪一下，页面顶部没有常驻提示；全站只读模式没有任何持续标识；同一错误每次刷新都重新弹 toast，用户无法回看。

## 修复
把页面或应用级状态放进页面内固定的 MessageBar，状态解除前保持可见；toast 只留时间敏感、跨页面的活动通知。同一状态只保留一条，多条合并。

## 正例反例
正例：网络断开时页面顶部 MessageBar 写着「离线，更改将在恢复后同步」，恢复后消失。反例：保存失败只在 toast 里提示，页面其他位置看不到失败状态。

## 证据与边界
> "If the message is time-sensitive, but relates to an activity or status from a different location, try a toast notification instead." —— Fluent 2 — MessageBar

边界：MessageBar 管页面或应用级状态，字段级错误仍写在字段旁；这句是 MessageBar 页给出的「何时改用 toast」的例外，不能反读成 toast 一律不该用。
