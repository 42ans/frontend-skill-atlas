---
id: TDM-18
type: rule
stance: constraint
title: 看到的点不等于命中的点
summary: 玻璃厚度与视差会让触点偏移
domain: layout
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: touch-design-for-mobile-interfaces
    loc: "p.353 / Ch.13 Practical Mobile Touchscreen Design"
    relation: quote
    note: 硬件设计带来的视差会影响表观精度
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要把视觉位置直接当成触摸命中位置：屏幕玻璃厚度、保护膜与视差会让用户感知到的触点与系统识别点偏移，紧凑相邻与贴边元素必须留缓冲，并优先在真机上验证。

## 为什么
书的提醒是：要认识到硬件设计会通过视差影响表观精度（p.353）。用户看到的是隔着玻璃折射后的图像，手指按在玻璃上；厚玻璃、贴膜或非手机触屏上，这个偏移会被放大——设计稿与模拟器里都看不出来。

## 体征
只有真机上偶发「点到了旁边的按钮」；贴膜后误触变多；车载与 POS 触屏上同一个小图标总差半格。

## 修复
贴边与相邻小目标之间留出可见间距；关键操作不要压在屏幕最边缘；上线前用目标设备（含贴膜状态）实测一遍命中率。

## 正例反例
正例：相邻图标之间留出一指宽的间距，边缘区留白。
反例：一排 24px 图标零间距贴边排列，模拟器里看着对齐。

## 证据与边界
> "recognize how hardware design can influence parallax to impact apparent accuracy." —— p.353

边界：间距充裕的大按钮受此影响较小；这条不是要求在网页里补偿视差数值，而是要求**留缓冲 + 真机验证**。
