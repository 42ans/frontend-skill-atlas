---
id: TDM-03
type: rule
stance: constraint
title: 触控尺寸按物理毫米定
summary: 同一个 dp 值在不同屏上能差出三成尺寸
domain: layout
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: touch-design-for-mobile-interfaces
    loc: "p.128 / Ch.6 Touch Accuracy"
    relation: quote
    note: 单一像素尺寸可被渲染成好几种物理尺寸，差异可达 30%
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要用单一的 dp／pt 数值当作触控目标的尺寸依据：同一个像素值在不同分辨率与密度下会被渲染成好几种物理尺寸，实际差异可达三成。要按物理尺寸设计，并把像素缩放因子算进去。

## 为什么
书的说法是：一个基于像素的尺寸至少能被渲染成五六种物理尺寸，真实尺寸差异可达 30%；而手指不是按像素来量的（p.128）。所以「48px 够大」这个判断本身是悬空的——它可能等于 7 毫米，也可能等于 9 毫米以上。

## 体征
按 44px 统一所有触控目标，在小屏密度的手机上明显偏小；同一个组件在平板上显得过大、在低端机上显得过小；设计稿上没有毫米口径。

## 修复
以物理尺寸（毫米／英寸）定规范，再换算到各平台单位；至少在真机上用实物尺比对一次最小目标；把「密度差异」写进设计规范，而不是只写一个 px 数。

## 正例反例
正例：规范写「主操作目标不小于 9 毫米见方」，再给各平台的换算值。
反例：规范只写「按钮高度 48px」，换台设备就失准。

## 证据与边界
> "There are at least half a dozen physical sizes a single pixel-based size can be rendered as, and real-world sizes can vary by up to 30%." —— p.128

边界：完全锁定机型与分辨率的封闭环境（专用终端）可以放宽，但仍应以实测物理尺寸校验，而不是凭 px 数值自信。
