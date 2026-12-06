---
id: TDM-01
type: rule
stance: constraint
title: 边缘与角落的目标要更大
summary: 四角与贴边目标约 12 毫米，才稳得住 95% 命中
domain: layout
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: touch-design-for-mobile-interfaces
    loc: "p.125 / Ch.6 Touch Accuracy"
    relation: quote
    note: 角落目标约 12 毫米才能保证 95% 命中
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
屏幕四角与边缘的触控目标不能和中心区用同一个尺寸：角落与贴边处要大到约 12 毫米，才能稳在 95% 左右的命中率；中心区可以更小。

## 为什么
书给的是实测口径而不是感觉：角落目标尺寸须约 12 毫米，才能保证至少 95% 的时候被准确点中（p.125）。原因在手的运动弧线——手指从中心向外伸时，越靠边越难控制落点，边缘还常被手指或握持姿势挡住。

## 体征
右上角「关闭 ×」、底边两个按钮做成了 32px 见方；单手操作时这几个位置的误触率明显高于中部；用户反复点不中后改用另一只手。

## 修复
角落与贴边的目标按物理尺寸放大到约 12 毫米见方（并留出周边空白），中心区可沿用较小的下限；把不常点又必须放在边角的东西挪到中部，或收进菜单。

## 正例反例
正例：底部导航项做成整块可点、高度覆盖到 12 毫米以上。
反例：四角各放一个 24px 的小图标按钮。

## 证据与边界
> "Corner target sizes must be about 12 millimeters to ensure they are accurately touched at least 95% of the time." —— p.125

边界：与 `WCAG-01`（可点目标至少 24×24 CSS px）不是同一条——那是无障碍的**下限**，本条说的是边缘区要显著更大才有稳定命中率。12 毫米是这本书的实测值，不是所有设备与握法都通用。
