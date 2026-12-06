---
id: WCAG-08
type: rule
stance: constraint
severity: P0
title: 一秒闪三次是硬上限
summary: 超过每秒三次的强闪可能诱发癫痫，不能上线
domain: a11y
scope: [web]
platform: web
detect: render
source_tier: standard
evidence:
  - ref: wcag
    loc: "Understanding / Three Flashes or Below Threshold > Intent of Three Flashes or Below Threshold"
    relation: quote
    note: 目标是不诱发光敏性癫痫
    clause: "SC 2.3.1 Three Flashes or Below Threshold"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold"
  - ref: wcag
    loc: "Understanding / Three Flashes or Below Threshold > Intent of Three Flashes or Below Threshold"
    relation: quote
    note: 红色闪烁更敏感，另有更严的判定
    clause: "SC 2.3.1 Three Flashes or Below Threshold"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

页面内容不得包含每秒超过三次的闪烁，除非它同时低于通用闪光阈值（够暗，或闪烁面积够小）；饱和红色闪烁另有更严的判定，必须单独复核。

## 为什么

这个阈值不是为了舒适，是为了不诱发癫痫（Three Flashes or Below Threshold 的 Intent 与 Benefits）。规范替掉了 WCAG 1.0 里「一点都不能闪」的写法，改成有量化阈值的版本：够暗或面积够小可以放行。人眼对红色闪烁比别的颜色更敏感，所以饱和度高的红色闪烁要按更严的那套算。

## 体征

促销 banner 每秒闪四五次来抢注意力；视频里有频闪的爆炸、警灯、故障灯；整屏饱和红闪；自动循环播放的 GIF 强闪；闪的时候「鼠标悬停就会停」——来不及，规范说这类反应比人的操作快。

## 修复

把闪烁压到每秒三次以内；或把会闪的区域缩到阈值面积以内、亮度压到阈值以下；红色闪烁单独用工具复核。能删就删——闪烁通常可以被别的强调方式替代；不能删就默认不自动播放，让用户主动触发。测这类风险要用专门工具（如 PEAT），肉眼看不可靠。

## 正例反例

正例：闪电镜头剪成每秒最多三次，且闪烁面积只占画面一角。
反例：首屏横幅的警报灯动图每秒闪五次，横跨大半个视口。

## 证据与边界

> "The intent of this success criterion is to allow users to access the full content of a site without inducing seizures due to photosensitivity." —— SC 2.3.1 Three Flashes or Below Threshold
> "People are even more sensitive to red flashing than to other colors, so a special test is provided for saturated red flashing." —— SC 2.3.1 Three Flashes or Below Threshold

边界：2.3.1（AA）允许低于阈值的闪烁，2.3.2（AAA）连一个像素都不许，两档不同时判定。2.2.2 管 blink（分心，可短时存在），2.3.1 管 flash（癫痫，一秒都不能留）——「闪烁」与「闪动」在规范里是两件事，别混。发光区域要按用户可能看到的最大尺度评估（视频全屏播放时按全屏算）；HDR / 非 sRGB 素材按规范给的亮度定义另算。这条只能靠渲染或专门工具判，脚本判不了。
