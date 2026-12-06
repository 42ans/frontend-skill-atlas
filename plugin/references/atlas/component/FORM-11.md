---
id: FORM-11
type: principle
stance: suggestion
title: 校验反馈尽量实时
summary: 越早告诉用户错了，改起来越省
domain: component
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: about-face-4
    loc: "p.646 / Ch.21 Design Details: Controls and Dialogs"
    relation: quote
    note: 校验控件要给尽量接近实时的充分反馈
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
做校验输入控件，关键是把反馈给得尽量接近实时，让用户当场发现错误、知道错在哪、知道怎么改。

## 为什么
原书说这类控件通常的做法是等用户输完再判定、再显示错误，这会让用户恼火并拖低效率；反馈越靠近实时，用户越能立刻抓住错误并明白补救办法。

## 体征
卡号填错一位，光标离开、点提交、页面刷新之后才看到一行「卡号无效」，还得回头逐位找是哪一位。

## 修复
在输入过程中给状态：字段下方常驻一行说明，输入时更新（合法变灰或打勾，非法写出原因）；不要只在 `submit` 时校验。技术上用 `input` 事件加防抖（见 FORM-12），提交时再全量校验一次兜底。

## 正例反例
正例：密码强度条随输入实时变化，并写出还缺哪类字符。
反例：提交后才提示「密码不符合要求」。

## 证据与边界
> "The key to successfully designing a validated entry control is to give users generous feedback, as close to real-time as possible" —— p.646

边界：原书说「尽量接近实时」，没有要求每敲一个字符就报错；它同页也承认有些校验必须等整段输入完成。这条讲反馈的及时程度，不是讲什么时候拦截提交，与 FORM-13 的前置禁用是两回事。
