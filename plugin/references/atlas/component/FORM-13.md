---
id: FORM-13
type: rule
stance: constraint
title: 空提示没换掉就别让提交
summary: 控件里还是提示文字，说明一个字没填
domain: component
scope: [web]
platform: web
severity: P2
detect: render
source_tier: book
conflicts: [FORM-10, FORM-12]
evidence:
  - ref: designing-interfaces
    loc: "p.398 / Ch.8 Getting Input from Users"
    relation: quote
    note: 提示未被输入替换前，禁用完成按钮
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
只要控件里还留着未被输入替换的提示文字，就应当禁用完成这一步的按钮。

## 为什么
原书说这个模式的目的是在继续之前告诉用户要做什么，所以不该让操作带着空提示通过；禁掉终点按钮，就不必再用错误消息去拦。

## 体征
输入框里灰字「请输入姓名」，旁边「下一步」是亮的；点下去后页面刷新，顶部才出现「请填写姓名」，用户白跑一趟。

## 修复
提交按钮加 `disabled`，在 `input` 事件里判断字段是否仍为空（`value.trim() === ''` 或仍是提示值），为空则保持 `disabled`；填上即恢复。禁用态旁边要有可见的原因文字，不能只是一个灰按钮。

## 正例反例
正例：提示未替换前按钮灰掉，旁边写「请先填写姓名」，填上即亮。
反例：按钮常亮，点了才报「请填写姓名」。

## 证据与边界
> "As long as the prompt is still sitting untouched in the control, disable the button" —— p.398

边界：这条限定了场景：控件里放的是「提示」（Input Prompt），不是已填的值；原书同页也说能准确猜到的值应当改用 Good Defaults。它与 FORM-12 的停顿校验、FORM-10 的「别打断录入」取向不同：AF4 倾向让用户先走、事后用非模态反馈告知，DI 在这里选择前置拦截。网页单次表单与高吞吐录入是两种情境，不判谁对。
