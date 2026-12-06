---
id: FLUENT-05
type: rule
stance: constraint
title: Alert 只留给可能丢东西的决定
summary: 未保存改动或不可逆操作，才配强制打断
domain: component
scope: [web]
platform: fluent
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Dialog / Types / Alert"
    relation: quote
    note: alert 是强制打断，只用于可能造成损失的决定
    clause: "Dialog / Types / Alert"
    url: "https://fluent2.microsoft.design/components/web/react/core/dialog/usage/"
review: unreviewed
status: draft
conflicts:
  - GOV.UK interruption pages：不可逆操作走独立页面问 Are you sure?；Fluent 用 alert dialog 就地确认。情境：GOV.UK 的公共服务事务流 vs Fluent 的企业应用，不裁决。
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->



## 断言
Alert dialog 只用于可能造成损失的决定，例如未保存的改动或确认破坏性操作；普通确认不要升级成 alert。

## 为什么
原文称 alert dialog 是 forceful interruptions，并把使用范围限定在 potential loss。

## 体征
每次进入设置页都弹 alert 要求确认；或只是切换筛选也弹强制框，把普通操作说成危险操作。

## 修复
没有损失风险的确认降级为普通 dialog 或内联确认；只有会丢数据、不可逆或影响他人时才用 alert。

## 正例反例
正例：关闭含未保存改动的编辑器时弹 alert，给「保存」「丢弃」「取消」。反例：打开通知偏好页先弹 alert 要求「同意」。

## 证据与边界
> "Alert dialogs are forceful interruptions. Use them only in cases of potential loss, like unsaved changes or confirming destructive actions." —— Dialog / Types / Alert

边界：原文没有定义「损失」的范围。GOV.UK 对不可逆操作习惯用独立 interruption page，不用 alert dialog，见 conflicts。

