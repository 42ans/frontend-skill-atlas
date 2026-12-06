---
id: ICON-17
type: technique
stance: suggestion
title: 内侧加一道很淡的白描边
summary: 图标内侧的半透明白描边让边缘更清楚
domain: icon
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.87"
    relation: quote
    note: 彩色图标带内白描边，边缘更锐
  - ref: the-icon-handbook
    loc: "p.87"
    relation: quote
    note: 白描边让边缘更清晰
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
在图标内侧加一道很淡的透明白描边，能让它的边缘看起来更清晰。

## 为什么
原书未展开；笔记只记了这套图标的做法。

## 体征
深色图标压在近黑底上，轮廓和背景糊成一片，得凑近才看出边界在哪；同一枚图标放到浅底上就正常。

## 修复
把「外描边或投影」改成「内侧 1px 半透明白」：描边画在图形里侧，透明度低到只在边缘带出一线亮，别加在外面把尺寸撑大。

## 正例反例
正例：彩色图标内缘一圈 rgba(255,255,255,.25)；反例：给整枚图标加 1px 纯白外描边，体积变大、边缘发硬。

## 证据与边界
> "these icons have a delicate transparent white inner border" —— p.87
> "This has the effect of making the borders appear crisper:" —— p.87

边界：这是对一套彩色图标的描述，不是所有线性图标的通则。极小尺寸上，1px 内描边会吃掉笔画；要不要加，按尺寸和底色定。
