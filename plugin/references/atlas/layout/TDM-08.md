---
id: TDM-08
type: rule
stance: constraint
title: 危险项要远离常用项
summary: 快动作精度更低，删除不该挨着保存
domain: layout
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: touch-design-for-mobile-interfaces
    loc: "p.192 / Ch.8 Imprecision and Probability"
    relation: quote
    note: 危险项放远，其余项不必留死区
review: unreviewed
modality_check: 原文用 should（应放远），语气是处方而非禁令；本库记为约束，指「危险项不得与常用项并排」，同时保留原文对「其余项不必留死区」的放宽。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不可逆或高风险的操作（发送、删除、取消预订、撤销）必须远离常用与正向操作；不要为了整齐把它们并排放在一起。

## 为什么
书的前提是「快动作更不准」：用户对常用操作会做得又快又不专注，而快动作精度更低，所以危险项要放得远（p.192）。同一个道理的另一面也写在同一句里——**其余项之间不必留死区**，只有危险项需要这份距离。

## 体征
「删除」紧挨「保存」，两个按钮同尺寸同色；「取消」贴在「提交」右边；误触后没有二次确认或撤销。

## 修复
把危险操作移出主操作区（放到页尾次要区、菜单或独立行），与常用项拉开一段可见距离；配上二次确认或可撤销的反馈；其余按钮之间按常规间距排即可。

## 正例反例
正例：「保存」在表单底部主位，「删除此条」在页面末尾的次要区，且可撤销。
反例：底部一行三个等宽按钮：取消 / 删除 / 保存。

## 证据与边界
> "While there’s no need for every click item to be surrounded by dead space, dangerous items should be placed far away from commonly used items." —— p.192

边界：这条管的是**位置距离**，不替代确认与撤销——距离降低误触概率，不能让高风险操作变得可撤销。非关键项不必被隔离。
