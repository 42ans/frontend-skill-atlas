---
id: FDP-05
type: rule
stance: constraint
title: 别把实时校验当默认
summary: 边输入边报错，时机往往过早或过晚
domain: component
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.64 / Form Design Patterns"
    relation: quote
    note: 实时反馈打断用户的时机不对
review: unreviewed
modality_check: 原文说的是实时反馈「often」导致割裂，不是每次都；本库记为约束，指「不要把实时校验当默认」，而不是禁止任何实时反馈（已报错的字段实时清错仍然可以）。
status: draft
conflicts:
  - about-face-4（p.646）：按 Face 的说法，校验控件的关键是「尽可能接近实时」地给反馈；本节说实时校验要么太早要么太晚、不该作为默认。情境相同（输入过程中的校验时机），结论相反，不裁决。
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要默认「边输入边校验、边报错」。实时行内校验打断用户的时机要么过早要么过晚，通常得到的是割裂的填写体验。

## 为什么
书的判断写在症状上：实时反馈的问题在于它要么太早、要么太晚地打断用户，结果往往是一次割裂的体验（p.64）。太早是在用户还没写完时就判错（「必填」在他正要填时闪着红），太晚是错误早已发生却在他已经离开该字段后才出现。

## 体征
刚敲第一个字符输入框就变红报「格式不正确」；邮箱还没打完就提示「域名无效」；用户每删一个字符都被重新评审一次。

## 修复
在**离开字段（blur）或停手片刻**之后校验单个字段，在**提交时**做整体校验；已经报过错的字段可在后续输入中实时清除错误，但不要在干净字段上抢着判错。

## 正例反例
正例：输入完邮箱、焦点离开时提示格式问题。
反例：每敲一个字母都校验一次，红字持续闪动。

## 证据与边界
> "The problem with live feedback is that it interrupts users either too early or too late, which often results in a jarring experience." —— p.64

边界：这条是**与本库既有条目相冲突**的判断，不是定论——`FORM-11`（来自 About Face 4）要求「尽量接近实时」，本库两边都收、都不裁决。折中做法（提交前不校验、停手后校验）落在两者之间，不冒充任何一方的原话。
