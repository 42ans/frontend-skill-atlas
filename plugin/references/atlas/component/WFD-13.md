---
id: WFD-13
type: rule
stance: suggestion
title: 能推断就别问
summary: 每多问一题，就多一次解析与输入的负担
domain: component
scope: []
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: web-form-design
    loc: "p.260 / Ch.10 Unnecessary Inputs"
    relation: quote
    note: 删掉不必要的问题，或换个时机、或自动推断
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
逐题盘查表单：删掉并非必要的字段，或挪到更合适的时机再问，或改成自动推断。每多问一题，用户都要先解析问题、组织答案、再在给定控件里输入。

## 为什么
书的建议是「对每个问题保持警惕」，从而去掉不绝对必要的、换更好时机或地点的、以及能自动推断的（p.260）。成本不只是打字——三个动作串起来，任何一步让用户犹豫都会降低完成率。

## 体征
注册就要填公司规模、职位、从哪里听说；地址可以从邮编推断却让用户手填；已经登录了还问姓名。

## 修复
逐题问三遍：真的需要吗？现在需要吗？能不能推断或复用已有数据？只有三问都是「是」才保留。

## 正例反例
正例：从登录会话取邮箱，从邮编预填城市，公司规模放到账号设置里再问。
反例：一屏 14 个字段，其中 6 个能从已有数据得到。

## 证据与边界
> "Being vigilant about every question you ask allows you to remove questions that are not absolutely necessary, or can be asked at a better time or place, or can be inferred automatically." —— p.260

边界：交易或合规要求的字段不能删，只能优化提问方式（默认值、分组、解释为什么需要）。
