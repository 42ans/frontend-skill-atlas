---
id: CLR-03
type: rule
stance: constraint
title: 主色相只取一到三种
summary: 界面主色相控制在三种以内，再多就没有主次
domain: color
scope: [web]
platform: web
detect: judgment
severity: P2
source_tier: book
evidence:
  - ref: designing-interfaces
    loc: "p.532 / 主色相限一到三种"
    relation: quote
    note: 界面的主色相只取一到三种，色相一多就分不出主次
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

界面的主色相不超过三种，再多就分不出主次。

## 为什么

作者的理由是主次：色相一多，用户就不知道该先看哪个颜色。限制色相数量，等于把“什么是主”固定在骨架里。

## 体征

- 一屏里同时出现品牌蓝、成功绿、警告橙、链接紫和标签青。
- 用户说不出主按钮是哪个颜色，每个模块都像一个入口。
- 每上一个新功能就多一种色相，色板越滚越大。

## 修复

把现有色相盘一遍，收敛成一个主色相加少量辅助色相；其余按语义归入固定的成功、警告、错误色组，不再按模块分配色相（应用值，非原书）。

## 正例反例

正例：主色相 220 承担品牌与主按钮，辅色相 160 只做次级强调，语义色各归其位。
反例：五个业务模块各用一种色相做标题，页面像五个产品拼起来。

## 证据与边界

> "Choose one, two, or at most three major color hues to use in the interface." —— p.532

边界：是上限不是下限，单色相界面也成立；图表、插画等表达性用色不在讨论范围内。
