---
id: WFD-05
type: rule
stance: constraint
title: 用撤销替代重置按钮
summary: 别用确认弹窗兜底，直接把按钮换成 Undo
domain: component
scope: []
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: web-form-design
    loc: "p.175 / Ch.6 Actions"
    relation: quote
    note: 点击 Reset 后把按钮换成 Undo
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要保留「一键清空」的 Reset，也不要靠确认弹窗兜底。做法是：点击后把 Reset 按钮就地换成 Undo，让用户能撤回——前提是输入过程中持续保存了数据。

## 为什么
书给的方案很具体：与其在点 Reset 时问「确定要清空吗」，不如在用户点了之后直接把 Reset 按钮换成 Undo 按钮（p.175）。确认弹窗只是把风险换成一次点击，而撤销把「不可逆」变成「可逆」——用户不必在点击前做判断。

## 体征
表单底部有「重置」按钮；点了弹「确定清空所有内容？」；取消后要重新填；误点后靠浏览器后退恢复。

## 修复
去掉 Reset；输入过程中持续保存草稿；破坏性动作执行后就地提供 Undo，并保留足够长的撤销窗口（见 `UNDO-03`）。

## 正例反例
正例：点「清空」后按钮变成「撤销清空」，内容可恢复。
反例：点「重置」→ 确认弹窗 → 内容清空，无恢复途径。

## 证据与边界
> "Rather than asking people to confirm that they’d like to reset a form when they click Reset, simply replace the Reset button with an Undo button after they select it." —— p.175

边界：这条要求持续的草稿保存——没有保存能力时，撤销按钮只是摆设；表单极短、重填成本可忽略时，为撤销维护存储可能不划算。
