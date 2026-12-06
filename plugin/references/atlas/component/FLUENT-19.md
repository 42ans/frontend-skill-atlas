---
id: FLUENT-19
type: principle
stance: suggestion
title: 对话框留给需要决策的时刻
summary: 对话框用于需要用户行动的事，不做信息展示
domain: component
scope: [web]
platform: web
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Dialog / Dialog Preview"
    relation: quote
    note: 规范把对话框定义为需要用户行动后才能继续的表面
    clause: "Fluent 2 — Dialog"
    url: "https://fluent2.microsoft.design/components/web/react/core/dialog/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
对话框是叠在当前流程上的补充浮层：要么提供额外交互，要么要求用户先做完一个动作才能继续。

## 为什么
规范说对话框是补充表面，要求用户采取行动后才能继续当前任务，典型例子是确认删除。页面同时把「无需行动的进展告知」指向 toast 这类轻量反馈。

## 体征
打开页面先弹「新功能」对话框，只有「知道了」；操作成功后再弹对话框复述结果；对话框正文是一大段说明，底部只有「关闭」。

## 修复
无需行动的信息改用页面内提示：MessageBar、toast 或就地文案；只有必须确认、必须选择或必须补一步操作时才用对话框，并让主按钮直接对应那个决定。

## 正例反例
正例：删除前弹对话框说明「删除后无法恢复」，主按钮是「删除」。反例：每次登录都弹「系统周末维护」的对话框，用户只能点「知道了」。

## 证据与边界
> "A dialog is a supplemental surface that can provide helpful interactions or require someone to take an action before they can continue their task, like confirming a deletion." —— Fluent 2 — Dialog

边界：只管「该不该用对话框」，不涉及尺寸、焦点或关闭行为。原文也说对话框可承载「有帮助的交互」，所以内嵌表单不违规；关键是用户得做点什么才能继续。
