---
id: FORM-12
type: technique
stance: suggestion
title: 停顿半秒再校验
summary: 打字时不打断，停下来才判定
domain: component
scope: [web]
platform: any
detect: render
source_tier: book
conflicts: [FORM-13]
evidence:
  - ref: about-face-4
    loc: "p.647 / Ch.21 Design Details: Controls and Dialogs"
    relation: quote
    note: 被动校验用约半秒的倒计时，按键即重置
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
被动校验可以并行跑一个约半秒的倒计时，每次按键重置；用户一停手就分析已经输入的内容。

## 为什么
原书说用户可能合法地停在半路（去处理别的事、或还没想好），逐键判定会打断；一直等到失焦又太晚。按键快于半秒时系统保持响应，停手超过半秒，应用就合理地认为他在思考，此时给出判断。

## 体征
每敲一个字符就闪一次红「格式错误」；或者输完最后一个字符后毫无反应，直到失焦才报错。

## 修复
用 `input` 事件重置一个约半秒的定时器（应用值：500 ms，非原书），到点才跑校验，把结果写进字段旁的提示行；`blur` 与提交时各再校验一次。校验逻辑要能容忍半成品，只检查已输入的部分。

## 正例反例
正例：输入邮箱时停手，半秒后下方出现「域名看起来不完整」。
反例：敲到 `a@` 就立刻标红「邮箱无效」。

## 证据与边界
> "The timer should be set to approximately half a second." —— p.647

边界：原书给的是「约半秒」这个量级，不是精确值，且只适用于被动校验（passive validation）；主动拒绝按键的控件不走这个定时器，而是当场拒绝并说明原因（FORM-15）。与 FORM-13 取向不同：这条让输入继续、只给反馈，那条是把终点按钮直接禁掉。
