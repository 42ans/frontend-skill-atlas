---
id: FLUENT-04
type: principle
stance: suggestion
title: 对话框是打断，不是通知
summary: 只是告知结果用 toast，补背景用 popover
domain: component
scope: [web]
platform: fluent
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Dialog / Dialog Preview"
    relation: quote
    note: 对话框常是打断，只该用于重要动作
    clause: "Dialog / Dialog Preview"
    url: "https://fluent2.microsoft.design/components/web/react/core/dialog/usage/"
review: unreviewed
status: draft
conflicts:
  - USWDS modal：把 modal 当 last resort，并避免在 modal 内放复杂表单；Fluent 把 dialog 用于重要动作且允许聚焦表单。情境：企业应用内的任务面 vs 公共服务页面，不裁决。
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->



## 断言
对话框是打断，只用于重要动作；只是告知刚发生的结果且无需操作，用 toast；只是补充不影响当前流程的背景，用 popover。

## 为什么
原文明确说对话框常常是打断，并在同段给出 toast 与 popover 两个更轻的替代面。

## 体征
保存成功后弹一个模态框，只写「已保存」和「确定」；或点开一段说明就压暗整页。

## 修复
纯告知改成 toast；背景说明改成 popover；只有需要人做决定或继续任务时，才用 dialog。

## 正例反例
正例：保存成功用 toast，字段说明用 popover，删除确认才用 dialog。反例：每次自动保存都弹一个「已保存」模态框。

## 证据与边界
> "Dialogs are often interruptions, so use them for important actions." —— Dialog / Dialog Preview

边界：需要阻断流程或确认破坏性操作时仍用 dialog。Fluent 把 dialog 用于重要动作，USWDS 则把 modal 视为最后手段，见 conflicts。

