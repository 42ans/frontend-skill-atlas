---
id: MOTION-13
type: technique
stance: constraint
title: 大幅位移要能关掉动效
summary: 大面积位移动效要提供关闭或减弱动效的开关
domain: motion
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: designing-interface-animation
    loc: "p.235 / Provide an Option to Reduce Animation"
    relation: quote
    note: 大面积位移时提供关闭/减弱动效的选项
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
位移动效覆盖大片视觉范围时，应当提供一个关闭或减弱动效的选项。

## 为什么
前庭失调用户对占屏面积大、感知距离远的动效最敏感（p.233–234），而他们中的多数也不想看到动效被全部消灭（p.234）。书给的办法是全站级的开关或切换按钮：默认开，关掉后停掉大面积运动（p.235–236）。

## 体征
首页有全屏视差或整屏状态切换，页面上找不到任何动效开关；设置里也没有相关项。用户只能靠关掉 JavaScript 或系统动画来躲开。

## 修复
在导航或设置里加一个全局的动效开关，默认开；关掉时停掉大面积位移、视差与自动播放，而不是只把透明度变化放慢。

## 正例反例
正例：站点头部右上角一个动效开关，关闭后全屏转场改成直接切换。
反例：只在某一段 hero 上放「跳过动画」，其它整屏动效照旧。

## 证据与边界
> "large amounts of movement that cover a lot of visual ground" —— p.235
> "consider offering an option to turn off, or reduce, the amount of motion" —— p.235

边界：原书的动词是 consider——面对大面积位移时「考虑」提供，不是每条动效都必须配开关（p.171 同样用 consider）。书是 2016 年的，没有 `prefers-reduced-motion` 这类系统级偏好；本条只要求「提供开关」，不替原书补媒体查询。
