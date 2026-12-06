---
id: TDM-12
type: rule
stance: constraint
title: 正文内联链接必须加下划线
summary: 只换颜色不够，眩光和色觉缺陷都会让色相失真
domain: component
scope: []
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: touch-design-for-mobile-interfaces
    loc: "p.239 / Ch.10 People Only Touch What They See"
    relation: quote
    note: 内联链接要下划线，不只是换颜色
review: unreviewed
modality_check: 原文用 should（应当），不是 must；本库记为约束，指「正文内联链接不得只靠颜色区分」，下划线是实现这条的具体做法，边界里已限定只作用于正文内联链接。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
网页正文里的内联链接必须加下划线，不能只靠换颜色或其他样式区分。

## 为什么
书的措辞不留余地：正文里的内联链接应当加下划线——不是只换颜色，也不是别的什么，就是下划线（p.239）。理由是颜色这条通道不可靠：色觉缺陷、户外眩光、调校不良的屏幕都会让色相失真，而下划线是形状线索，不随显示条件消失。

## 体征
正文里的链接只比正文深一点点的蓝色、无下划线；在强光下或灰度模式下完全看不出哪里可点；用户靠悬停光标才发现是链接。

## 修复
正文内联链接默认带下划线（必要时用 `text-decoration-thickness` 与 `underline-offset` 调观感，而不是去掉）；颜色作为增强而非唯一线索。

## 正例反例
正例：正文里的链接深色 + 下划线，悬停时下划线加粗。
反例：正文里的链接只是蓝色、无下划线，旁边还有同色强调文字。

## 证据与边界
> "Inline links in text, especially on the web, should be underlined. Not just change color, nor anything else – but underlined." —— p.239

边界：这条针对**正文内联链接**；按钮、导航项靠形状与位置已能自证可点，不必强制下划线。与 `IDP-29`（行内链接不能只靠颜色区分）同向，本条更具体：那个「不只颜色」的线索就是下划线。
