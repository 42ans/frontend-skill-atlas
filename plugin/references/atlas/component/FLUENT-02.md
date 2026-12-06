---
id: FLUENT-02
type: rule
stance: constraint
title: 一个版面只留一个主按钮
summary: 两个实心主按钮，等于没有主按钮
domain: component
scope: [web]
platform: fluent
severity: P1
detect: render
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Button / Layout"
    relation: quote
    note: 一个 layout 只给最重要的动作 primary 样式
    clause: "Button / Layout"
    url: "https://fluent2.microsoft.design/components/web/react/core/button/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
一个版面只给最重要的动作 primary 样式；如果有多个同等优先级的动作，所有按钮都用中性背景，而不是都做成 primary。

## 为什么
原文要求一个 layout 只有一个 primary；优先级相同的动作再抢主按钮的视觉重量，就互相抵消了。

## 体征
表单底部并排两个品牌色实心按钮；或工具栏里每个按钮都是 primary，分不出下一步该点哪个。

## 修复
只给最重要的动作 primary；其余改 secondary、subtle 或 transparent。若多个动作同等重要，全部改成中性背景。

## 正例反例
正例：一个「保存」primary，旁边「取消」secondary。反例：「保存」和「提交」都做成实心品牌色。

## 证据与边界
> "Only use one primary button in a layout for the most important action. If there are more than two buttons with equal priority, all buttons should have neutral backgrounds." —— Button / Layout

边界：原文说的 layout 指同一任务面；卡片列表里每张卡各有一个主操作算不算同一 layout，原文没有细分。GOV.UK 同样反对一页多个 default button，二者一致。
