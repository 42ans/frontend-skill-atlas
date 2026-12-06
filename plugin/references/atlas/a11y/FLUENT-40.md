---
id: FLUENT-40
type: rule
stance: constraint
title: 可聚焦的骨架占位要有名字
summary: 骨架屏能被 Tab 到时，读屏不能只念一块空白
domain: a11y
scope: [web]
platform: fluent
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Skeleton / Loading name"
    relation: quote
    note: 可聚焦的骨架加载需带可访问名称或标签
    clause: "Skeleton / Loading name"
    url: "https://fluent2.microsoft.design/components/web/react/core/skeleton/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

加载组件可以聚焦、又在显示骨架内容时，要给它一个可访问名称或标签。

## 为什么

原文把两个条件并列——focusable 与 showing skeleton content——然后要求补 name 或 label。它没有规定名称写什么，也没有讨论骨架该不该被聚焦。

## 体征

Tab 走到骨架卡片，读屏念「按钮」或者静默；焦点停在一片灰条上，用户不知道在等什么；骨架块被当成一张没有名字的图；加载完成后名称还留在容器上，念的是过期的状态。

## 修复

给容器加 aria-label 说明在加载什么（例如「正在加载订单列表」），或关联一段可见标签；骨架图形本身设 aria-hidden；不可聚焦的骨架不必命名。加载结束后把名称与骨架一起撤掉。

## 正例反例

正例：可聚焦的骨架区域带 `aria-label="正在加载订单列表"`。反例：整块骨架只有 `<div class="skeleton" />`，可聚焦、无名称。

## 证据与边界

> "If a loading component is focusable and showing skeleton content, make sure to include an accessible name or label" —— Skeleton / Loading name

边界：原文限定「可聚焦且显示骨架」这两个条件同时成立；它没有要求所有骨架屏都命名，也没说清用 aria-label 还是可见标签。名称的一般要求见 IDP-05。骨架该不该进 Tab 序列，原文未表态，本条不替它决定。
