---
id: FLUENT-17
type: rule
stance: constraint
title: 提示条只放补充信息，不放必需内容
summary: 提示条会被遮挡或读不到，只放补充信息
domain: component
scope: [web]
platform: web
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Tooltip / Tooltip Preview"
    relation: quote
    note: 规范把提示条限定为有帮助但非必需的信息
    clause: "Fluent 2 — Tooltip"
    url: "https://fluent2.microsoft.design/components/web/react/core/tooltip/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
提示条用于「有用但非必需」的纯文本说明；必需信息该放在常驻可见处（我们的推断：原文只限定用途，没有说不许）。

## 为什么
规范把提示条限定为「有帮助但非必需」的纯文本信息。必需信息放进去，用户不悬停就拿不到，任务会卡住。

## 体征
图标按钮没有可见文字，含义只写在悬停提示里；必填格式要求只出现在字段的提示条中；触屏上同一操作没有任何常驻说明。

## 修复
把必需信息移到常驻位置：按钮可见文字、字段标签、帮助文本或页面说明；提示条只保留快捷键、全称等补充。不要让流程依赖悬停。

## 正例反例
正例：工具栏图标按钮带可见标签，提示条补充「快捷键 Ctrl+B」。反例：只有图标，且「导出为 CSV」这个关键含义只写在提示条里。

## 证据与边界
> "Tooltips should be used to provide helpful but non-essential, plaintext information." —— Fluent 2 — Tooltip

边界：只约束信息是否必需，不禁止用提示条解释图标；触屏与无障碍场景下的缺失由这条原则覆盖。原文未规定触发方式或停留时长。
