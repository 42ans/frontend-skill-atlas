---
id: MOTION-15
type: rule
stance: constraint
title: 超过五秒要能暂停
summary: 超过五秒的自动动效要给暂停/播放控制
domain: motion
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: designing-interface-animation
    loc: "p.239 / The WCAG on Animation"
    relation: quote
    note: WCAG 对五秒以上动画的暂停控制要求
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
任何超过五秒的移动、闪烁或自动滚动，都要提供暂停与播放控制。

## 为什么
这是 WCAG 的另一条建议（p.239）。书把第二种情形单列：任何自动更新的内容——循环轮播、通知流——都应该有停止与启动的机制。原因是运动控制受限的人很难追上一个自己不停在动的界面，给持续更新的动效提供控制对他们帮助很大（p.237）。

## 体征
自动轮播的 banner 没有暂停按钮，手指刚要按就翻页；自动滚动的新闻条只能等它滚完；轮播在获得焦点时也不停。

## 修复
给超过五秒的自动动效加播放/暂停按钮，并让它在被交互时自动暂停；控件本身要能获得焦点、能用键盘操作（p.238）。

## 正例反例
正例：轮播右下角有暂停键，鼠标悬停或键盘聚焦时也暂停。
反例：全屏自动播放的演示动画，只能等它播完。

## 证据与边界
> "Add pause controls on animations longer than five seconds." —— p.239

边界：书说五秒规则对普通 UI 转场基本不适用——状态切换、按钮悬停不会跑五秒；它针对的是 hero 动画、软件演示、轮播这类长动效。本条只管后者。
