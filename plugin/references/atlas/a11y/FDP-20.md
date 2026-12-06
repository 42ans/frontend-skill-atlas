---
id: FDP-20
type: rule
stance: constraint
title: 上传控件的标签不要随文件名改
summary: 标签描述控件，不该变成内容的回声
domain: a11y
scope: []
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.321 / Form Design Patterns"
    relation: quote
    note: 标签要描述输入，并保持不变
review: unreviewed
modality_check: 原文用 the label should describe the input and remain unchanged（应当不变）；本库记为约束，指「label 不得随已选文件名改写」，状态文本另放。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
文件上传控件的标签要始终描述这个控件本身（「上传发票」），不要随着已选文件名去改写标签文案。

## 为什么
书的判断是：把标签改成反映输入值的做法会让人困惑，因为标签应当描述输入，并保持不变（p.321）。标签是「这是什么」的答案；一旦它变成「你选了什么」，用户失去的是定位信息，读屏用户更会在每次聚焦时听到一个不断变化的名字。

## 体征
标签从「上传文件」变成「已选择 invoice.pdf」；选第二个文件后标签又变；读屏把文件名当控件名播报。

## 修复
标签固定描述用途；已选文件名放在控件旁的独立状态文本里（可用 `aria-live` 播报），不要写进 `label`。

## 正例反例
正例：标签「上传发票」，旁边一行「已选：invoice.pdf」。
反例：标签本身就是「已选择 invoice.pdf」。

## 证据与边界
> "Updating the label to reflect the input’s value is confusing because the label should describe the input and remain unchanged." —— p.321

边界：这条针对 `label` 元素；「已选文件」这类状态提示当然要随值变化，但它是**状态**，不是标签。
