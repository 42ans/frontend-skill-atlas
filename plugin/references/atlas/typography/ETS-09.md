---
id: ETS-09
type: rule
stance: constraint
title: 注释字号不得大于正文
summary: 附属信息的字号一涨，就与正文抢注意力
domain: typography
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: the-elements-of-typographic-style
    loc: "p.68 / Structural Forms & Devices"
    relation: quote
    note: 脚注 8–9pt，尾注 9–10pt
review: unreviewed
modality_check: 原文是「rarely need to be larger」（很少需要更大），不是禁令；本库写成约束，指「注释不得大于正文」这个方向，数值按网页可读性另行收紧，边界里已说明。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
注释文字不得大于正文。脚注通常在 8–9pt 量级，尾注 9–10pt 量级；注释是附属信息，字号一大就会与正文争夺注意力。

## 为什么
书直接给了量级：脚注很少需要大于 8 或 9 pt，尾注通常用小字号，9 或 10 pt（p.68）。注释与正文混排在同一页时，字号是唯一的层级信号；两者一样大，读者就会把注释当正文读，正文的节奏被打断两次。

## 体征
脚注与正文同为 16px；注释用加粗与正文区分；读者读到一半掉进脚注，再找不回位置。

## 修复
注释字号明显小于正文（网页里通常 13–14px 起，保证可读），并用位置与留白分层；不要靠加粗或变色代替字号差。

## 正例反例
正例：正文 16px，脚注 13px，之间有分隔线并留出间距。
反例：脚注与正文同为 16px，只把脚注缩小到 10px 到不可读。

## 证据与边界
> "Footnotes rarely need to be larger than 8 or 9 pt. Endnotes are typically set in small text sizes: 9 or 10 pt." —— p.68

边界：8pt 是印刷尺寸，网页上 8pt≈10.7px 已低于可读下限——**方向照搬、数值不照搬**：注释要更小，但不小于可读性底线（这一点本库按无障碍要求收紧，属于应用值）。
