---
id: WCAG-09
type: rule
stance: constraint
severity: P1
title: 错误要用文字点名字段
summary: 只把表单重画一遍，等于没告诉用户哪里错了
domain: a11y
scope: [web]
platform: web
detect: judgment
source_tier: standard
evidence:
  - ref: wcag
    loc: "Understanding / Error Identification > Intent of Error Identification"
    relation: quote
    note: 仅重画表单、不给失败提示，不算识别
    clause: "SC 3.3.1 Error Identification"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/error-identification"
  - ref: wcag
    loc: "Understanding / Error Identification > Intent of Error Identification"
    relation: quote
    note: 要说明错误性质并指出是哪个字段
    clause: "SC 3.3.1 Error Identification"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/error-identification"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

提交失败时，错误必须以**文字**说明，并指出出错的是哪一项、错在什么地方：是必填项没填，还是值越出了允许的格式或范围。只把表单重新显示一遍、只在视觉上换个颜色或描个边，都不满足。

## 为什么

「输入错误」在规范里是有定义的：用户该填没填，或填的值不符合要求的格式与允许值。规范还说清了两件常被漏掉的事：一是失败不能只重画表单；二是如果系统自动把越界的值改成了合法值，这个纠正也必须告诉用户。文字是底线，因为颜色、图标对看不见的人不成立。

## 体征

提交后整页刷新回原样，页面上没有任何红字或提示；字段被描了红边，但没有任何文字说明；顶部只写「有错误」却不说是哪个字段；值被自动纠正成合法值，用户不知道自己的输入被改了；错误文案出现在屏幕外，没有滚动或聚焦过去。

## 修复

在字段旁或顶部汇总里给一条具体文字：「邮编需为 6 位数字」「邮箱格式不对」「起拍价不能低于当前最低出价」。说清是「没填」还是「格式 / 范围不对」；自动纠正过的值要显式说明。给一个可聚焦的错误汇总，并让每条错误能跳回对应字段。

## 正例反例

正例：邮箱格式错时显示「邮箱格式应为 name@domain.com」。
反例：提交后只把输入框描红，页面上没有一行文字说明哪里错了。

## 证据与边界

> "In the case of an unsuccessful form submission, it is not sufficient to only re-display the form without providing any hint that the submission failed." —— SC 3.3.1 Error Identification
> "This SC requires that users be provided with information about the nature of the error, including the identity of the item in error." —— SC 3.3.1 Error Identification

边界：规范不规定错误的呈现方式——顶部汇总、字段旁内联、对话框都行，本条只管「有没有用文字说清」。怎么改由 3.3.3 管（WCAG-10），两条常可用同一句文案同时满足。程序化关联（把错误文本绑到字段、标记无效状态）属于 1.3.1 与 4.1.2，不在这条里；颜色与图标可以和文字并存，但不能是唯一线索。浏览器原生校验虽然满足本条，但默认文案往往太笼统、且不随页面缩放，不能替代针对性的 3.3.3。
