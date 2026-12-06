---
id: FORM-14
type: rule
stance: suggestion
title: 同一信息接受多种写法
summary: 日期电话卡号，别只认一种格式
domain: component
scope: [web]
platform: web
detect: render
source_tier: book
conflicts: [FORM-04, FORM-05, FORM-06]
evidence:
  - ref: designing-interfaces
    loc: "p.370 / Ch.8 Getting Input from Users"
    relation: quote
    note: 日期、电话、卡号等应接受多种书写格式
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
对日期、地址、电话、卡号这类输入，应当接受多种合法书写格式，而不是只认一种。

## 为什么
原书把这归到 Forgiving Format：用户不知道自己该用哪种写法时，宽容地解析比让他重打一遍更省事；拒绝合法写法，等于把系统的死板转成用户的成本。

## 体征
电话只认一种带连字符的写法，输入纯数字被判无效；日期只认 `YYYY-MM-DD`，输入 `2024/1/5` 报「格式错误」。

## 修复
解析前先归一化：去掉空格与常见分隔符，接受两种常见顺序；日期用 `<input type="date">` 让浏览器按本地习惯给日历，或解析多种写法后统一存储。确实无法解析时，在字段旁写出接受的格式示例。

## 正例反例
正例：带括号、带连字符、纯数字三种电话写法都能存成同一个号码。
反例：只接受一种写法，其余一律「格式无效」。

## 证据与边界
> "Accept multiple formats for dates, addresses, phone numbers, credit card numbers, and so on" —— p.370

边界：这是「在可能时宽容」的建议（原书小节标题是 be forgiving when possible），不是无条件放宽：有界数值、有限枚举仍应让控件限制取值（FORM-04、FORM-06），宽容针对的是同一信息的不同写法（分隔符、顺序、本地习惯）。卡号校验位这类唯一性要求仍须校验。
