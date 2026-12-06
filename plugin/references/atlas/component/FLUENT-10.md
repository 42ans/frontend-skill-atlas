---
id: FLUENT-10
type: rule
stance: constraint
title: 先汇总错误，再逐字段标错
summary: 焦点先去顶部汇总，再落到每个出错字段
domain: component
scope: [web]
platform: fluent
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Message bar / Layout / Within a form"
    relation: quote
    note: 提交失败先移焦点到顶部汇总，再补内联错误
    clause: "Message bar / Layout / Within a form"
    url: "https://fluent2.microsoft.design/components/web/react/core/messagebar/usage/"
review: unreviewed
status: draft
conflicts:
  - IDP-18（Inclusive Design Patterns p.280）：整表错误放在提交按钮上方，理由是用户正看着按钮；Fluent 放表单顶部并把焦点移过去。情境：长表单/放大视图 vs 底部提交后就近提示，不裁决。
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->



## 断言
表单提交失败时，先把焦点移到表单顶部的错误汇总（必要时滚动页面），再在每个出错字段旁用内联错误重复具体问题。

## 为什么
原文给出这个顺序：汇总让人知道整体失败，内联错误让人就地修改；只做其中一半，用户要么不知道有几处错，要么得自己找。

## 体征
提交后只有字段红框，页面没滚动，用户不知道有几处错；或只有顶部汇总，字段旁没有标记。

## 修复
提交失败后把焦点送到顶部汇总，汇总项链接到对应字段；每个出错字段同时显示同一措辞的内联错误。

## 正例反例
正例：顶部汇总列出两处错误并链接到字段，字段旁重复同样的话。反例：只在第一个字段下写一句错误，其他错处没提示。

## 证据与边界
> "When a form is submitted with errors, focus moves up to the message bar at the top of the form, scrolling the page, if necessary. The specific errors are then reinforced with one or more inline error messages next to the problematic fields." —— Message bar / Layout / Within a form

边界：Fluent 把汇总放表单顶部并搬焦点；IDP-18 要求整表错误放提交按钮上方，二者位置冲突，见 conflicts。GOV.UK 的错误汇总也在 main 顶部并移焦点，与 Fluent 同向。

