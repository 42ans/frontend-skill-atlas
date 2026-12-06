---
id: FLUENT-06
type: rule
stance: constraint
title: 对话框里不要再开对话框
summary: 叠两层对话框，Esc 都要按两次
domain: component
scope: [web]
platform: fluent
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Dialog / Accessibility / Nesting dialogs"
    relation: quote
    note: 对话框里的动作应推进流程，不应再叠一层
    clause: "Dialog / Accessibility / Nesting dialogs"
    url: "https://fluent2.microsoft.design/components/web/react/core/dialog/usage/"
modality_check: "原文 Don't nest dialogs 与 should move people forward；断言同强度，已核本条引文"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要在对话框上再叠一个对话框；对话框里的动作应把人推向下一步，而不是再开一层。

## 为什么
原文说太多对话框会让人偏离原情境，对认知障碍用户和用放大视图的人尤其难。

## 体征
删除确认框里点「查看影响」又叠一个 dialog；关闭时要连按两次 Esc，焦点还回不到原处。

## 修复
把第二层内容并进当前 dialog；需要多步就换成 drawer 或独立页面；先关掉当前层再推进。

## 正例反例
正例：删除确认框内直接列出影响，不再开第二层。反例：确认框里再开「高级选项」dialog，Esc 一层层退。

## 证据与边界
> "Don’t nest dialogs. Selecting an action in a dialog should move people forward in their workflow." —— Dialog / Accessibility / Nesting dialogs

边界：原文未给例外。浏览器原生文件选择器、系统权限框不算应用内嵌套 dialog。
