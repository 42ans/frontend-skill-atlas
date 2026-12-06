---
id: FDP-07
type: rule
stance: constraint
title: 错误文案不要写 Please
summary: 客套话拖慢阅读，还暗示用户有得选
domain: copy
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.67 / Form Design Patterns"
    relation: quote
    note: 别用 Please 开头
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
错误信息不要在开头加「Please」这类客套话。它既拖慢阅读，又暗示这件事有得选。

## 为什么
书的建议是避开这种客套：不要每条错误都用「Please」开头（p.67）。在错误摘要里重复出现时更糟——错误列表本来就该扫读得快，每一条都先读一个无信息量的词，等于把关键内容整体后移。

## 体征
「Please 输入有效的邮箱地址」「Please 检查以下字段」；同一份错误摘要里出现五次 Please；错误文案比字段标签还长。

## 修复
直接说哪里不对、怎么改：「邮箱地址格式不对，例：name@example.com」。要体现礼貌就放在页面的整体语气里，而不是每条错误的开头。

## 正例反例
正例：「密码至少 8 位」。
反例：「Please make sure your password is at least 8 characters long.」

## 证据与边界
> "Avoid pleasantries, like starting each error message with “Please.”" —— p.67

边界：这不是禁止礼貌——书反对的是把客套塞进每条错误的前缀。中文语境里「请」的语感不同，但同理：错误行第一个字应该是信息。
