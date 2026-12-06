---
id: WFD-10
type: rule
stance: suggestion
title: 只校验用户不确定的字段
summary: 姓名不用实时确认，用户名才需要
domain: component
scope: []
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: web-form-design
    loc: "p.251 / Ch.9 Inline Validation"
    relation: quote
    note: 行内校验只帮「不保证知道答案」的字段
review: unreviewed
modality_check: 原文的口吻是「没必要替我确认姓名」（no need to），不是禁令；本库写成「只该给不确定的字段」，边界里已说明格式检查仍属提交流程，不构成禁止。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
行内校验只该给用户**无法确定答案**的字段（用户名是否被占用、密码强度够不够），不要给姓名、地址这类他必然知道的字段。全量实时确认只会变成干扰。

## 为什么
书的说法是：用行内校验去帮那些「答案不保证知道」的问题——我知道我叫什么，没必要替我确认（p.251）。对必然正确的字段做校验，用户学到的只是「这些绿勾没意义」，等真的出现警告时也不再当真。

## 体征
每个字段填完都弹一个绿勾；姓名框也做「已校验」提示；用户对校验提示完全无感，真正的错误提示被忽略。

## 修复
只为服务端才有答案的字段（唯一性、强度、可用性）做行内校验；其余字段交给提交时的统一检查与格式提示。

## 正例反例
正例：用户名一离开就提示「已被占用，建议加数字」。
反例：姓名框填完弹出「✓ 姓名有效」。

## 证据与边界
> "Use inline validation to help people with answers they aren’t guaranteed to know. I know my name, so there’s no need to validate it for me!" —— p.251

边界：这条限定「校验谁」；「什么时候校验」是另一条（`WFD-11`）。纯格式检查（邮箱格式）不必做行内，但也不算「无效」，它属于提交流程的一部分。
