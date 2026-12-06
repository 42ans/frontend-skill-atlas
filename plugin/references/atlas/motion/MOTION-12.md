---
id: MOTION-12
type: rule
stance: constraint
title: 单纯讨喜不算目的
summary: 唯一不被允许的目的：单纯为了让界面更讨喜
domain: motion
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: designing-interface-animation
    loc: "p.63 / Have a Known Purpose"
    relation: quote
    note: 只以讨喜为目的的动效通常适得其反
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
唯一不被允许的目的，是「单纯为了讨喜」；只为提高好感而加的动效，通常适得其反。

## 为什么
书的判断是：讨喜不是动画本身能造出来的东西，用户视角里这类动效往往正好相反（p.63）。目的必须能挂到一个设计结果上，而「更讨喜」不是可指认的结果。

## 体征
按钮悬停时图标转一圈、卡片无端弹一下、空状态放一个小人在挥手——去掉这些动效，界面功能一模一样。

## 修复
把纯讨喜的动效要么删掉，要么改挂一个具体结果：提示状态已变、指明内容从哪儿来、说明操作已生效。

## 正例反例
正例：收藏按钮点下后星标弹一下，目的是确认「已收藏」。
反例：登录按钮 hover 时图标旋转一圈，只为了有趣。

## 证据与边界
> "An animation you add solely to increase delight usually does exactly the opposite from the user’s perspective." —— p.63

边界：书并不反对趣味。后文明确说，有目的的动效不排除 fun or delight（p.120）；被排除的是「只有讨喜这一个理由」的情况。别把这条读成界面不许有趣。
