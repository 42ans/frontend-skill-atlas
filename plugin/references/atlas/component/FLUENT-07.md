---
id: FLUENT-07
type: rule
stance: constraint
title: 对话框表单只放当前任务
summary: 字段一多，人就忘了自己本来在做什么
domain: component
scope: [web]
platform: fluent
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Dialog / Forms in dialogs"
    relation: quote
    note: 对话框表单要聚焦，长了会丢原任务情境
    clause: "Dialog / Forms in dialogs"
    url: "https://fluent2.microsoft.design/components/web/react/core/dialog/usage/"
review: unreviewed
status: draft
conflicts:
  - USWDS modal：避免在 modal 内使用按钮以外的组件、避免复杂表单；Fluent 允许与当前任务相关的聚焦表单。情境：企业任务对话框 vs 公共服务页，不裁决。
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->



## 断言
对话框里的表单只放与当前任务直接相关的字段；表单一长，人会忘记最初的任务情境。

## 为什么
原文说表单可以放进 dialog，但必须保持聚焦且与主目标相关，否则人会忘记自己原本在做什么。

## 体征
从列表点「重命名」，弹出的却是含十几个字段的完整编辑表单；或确认框里塞进一整套设置项。

## 修复
只留完成当前动作必需的字段；其余移到独立页面或面板，并让原任务上下文保持可见。

## 正例反例
正例：重命名 dialog 只有名称字段和「重命名」「取消」。反例：点「归档」弹出含通知、权限、标签的完整表单。

## 证据与边界
> "Keep forms within dialogs focused and relevant to the main goal. If dialog forms are too long, people may forget the context of their initial task." —— Dialog / Forms in dialogs

边界：Fluent 允许 dialog 内放聚焦表单；USWDS 明确避免 modal 内除按钮外的组件，见 conflicts。

