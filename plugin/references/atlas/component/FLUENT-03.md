---
id: FLUENT-03
type: rule
stance: constraint
title: Close、Cancel、Dismiss 按结果选词
summary: 收起表面用 Close，丢弃改动用 Cancel
domain: component
scope: [web]
platform: fluent
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Button / Content / Buttons to end a task: Done, Finish, Close, Got it, and Dismiss"
    relation: quote
    note: 三个词各自对应不同的任务状态变化
    clause: "Button / Content / Buttons to end a task"
    url: "https://fluent2.microsoft.design/components/web/react/core/button/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
Close 只收起表面、不改任务状态；Cancel 中止任务并丢弃未保存改动；Dismiss 关闭且以后不再提醒。三者按结果选词，不能混用。

## 为什么
原文只给用法边界，没有展开因果。混用会让人误判改动是否保留，尤其是「关闭后草稿还在不在」。

## 体征
删除确认框写「关闭」，但实际丢弃了草稿；或右上角 X 与底部「关闭」并存，行为还不一样。

## 修复
会丢弃未保存内容用 Cancel；只是收起表面用 Close；关闭且以后不再提示用 Dismiss。同一表面不要同时放 X 和 Close 按钮。

## 正例反例
正例：编辑窗底部「取消」丢弃改动，右上角 X 只收起。反例：底部按钮写「关闭」却把未保存内容清掉。

## 证据与边界
> "Don’t confuse Close with Cancel." —— Button / Content / Buttons to end a task
> "closing a dialog, drawer, or window, with no effect on the state of the task in progress." —— Button / Content / Buttons to end a task

边界：原文明确 X 不要和 Close 按钮并用；Done、Got it、Finish 另有场景，不归此条。
