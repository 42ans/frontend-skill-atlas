---
id: VDQI-13
type: technique
stance: suggestion
title: 边距里的数字可以替掉框线
summary: 观测值写进图边距，标准框、范围框、刻度都能省
domain: dataviz
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.146 / Ch.7 Multifunctioning Graphical Elements"
    relation: quote
    note: 边距数值同时取代标准框、范围框与坐标刻度
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
把观测数值直接放进图边距，可以去掉标准坐标框，连范围框也能省，并取代坐标刻度。

## 为什么
这些数字本来就该出现一次：写在边距里，它们同时完成了「标注数值」和「标定位置」两件事（p.146），框线与刻度反而成了重复。原书把它归为多功能墨水——一处墨干几件活。

## 体征
图上有框、有刻度、旁边还有一张数值标签；同一组数在轴标签与数据标签里各出现一次；框线只是为了「看起来是个图」。

## 修复
把要标的值写在该点的正上/正下方（或对角线外），删掉轴与框；数值位置靠自身字号与间距对准数据点。数值多到写不下时，回到框线加少量刻度。

## 正例反例
正例：点上方直接标数字，图上没有轴、没有框。
反例：轴标一遍、数据标签再标一遍，框线把两者框在一起。

## 证据与边界
> "the numbers in the margin eliminate the standard frame and even a range-frame, replace the coordinate ticks" —— p.146

边界：适合点少、值需要精确读的图（折线节点、散点、条形端点）。点多到标签会互相压时，回退到轴 + 稀疏刻度；这条不是「所有图都去轴」。
