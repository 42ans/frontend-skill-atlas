---
id: TDM-07
type: rule
stance: constraint
title: 整块可点，别只让图标可点
summary: 按钮的框也是按钮，热区要铺到边界
domain: layout
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: touch-design-for-mobile-interfaces
    loc: "p.186 / Ch.8 Imprecision and Probability"
    relation: quote
    note: 按钮的大框常常不可点，只有里面的字与图标可点
review: unreviewed
modality_check: 原文是「all too often not clickable」（常常如此），不是每次都；本库记为约束，指「热区不得止于字形」，容器内的 padding 必须算可点区。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
可点区域必须铺到整个按钮、整行或整块的边界，不能只有里面的图标或文字可点。

## 为什么
书的观察很刺眼：即便在按钮内部，那个大框也常常不可点，可点的只有框里的字或图标（p.186）。对触摸来说这是双重损失——用户以为自己点到了框里，实际点空了，目标在物理上缩小到只剩字形那一小块。

## 体征
点卡片右侧空白没反应，必须精确点标题；按钮四周的 padding 点了没动静；用户第二次会刻意瞄准文字再点。

## 修复
把热区铺到容器边界（整行或整块成为触发区），用事件委托或给容器加可点语义；需要嵌套次级操作时，把次级热区单独划出来并留间距。

## 正例反例
正例：整行列表项可点进详情，行内「删除」是独立热区。
反例：只有行内标题文字可点，其余是死区。

## 证据与边界
> "Even inside buttons, the big box is all too often not clickable, just the word or icon inside it." —— p.186

边界：与 `DI-07`（目标周围那圈空白也可以点）同向但不同层——那条讲周围的空白，本条讲**容器内部**的 padding 也算热区。纯展示容器不必强行可点。
