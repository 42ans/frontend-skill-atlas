---
id: ICON-07
type: rule
stance: constraint
title: 小尺寸是重画，不是缩小
summary: 小尺寸版本要重画，别把大图直接等比缩下来
domain: icon
scope: [web]
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.98 / Ch.6 Modern challenges of icon creation"
    relation: quote
    note: 小尺寸仍需单独出优化过的位图
  - ref: the-icon-handbook
    loc: "p.43 / Ch.3 Drawing at 16 pixels"
    relation: quote
    note: 缩到 16px 常需重画
  - ref: the-icon-handbook
    loc: "p.43"
    relation: quote
    note: 16px favicon 加 3px 内边距后只剩 10px，需按剩余空间重画
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
一个图标要给多个尺寸时，小尺寸版本要按该尺寸单独优化甚至重画，不能把大尺寸直接等比缩小交付。

## 为什么
原书用 xScope 的对照说明：专门画的小尺寸图标，和把大图直接缩小的版本并排，后者明显更差；所以小尺寸仍要单独出优化过的位图（p.98）。p.43 也说，缩小之后通常需要微调甚至从零重画。

## 体征
小尺寸图标一看就是从大图缩下来的：细线消失、笔画糊在一起、圆角变成灰边，和旁边同尺寸的图标比更灰更软。

## 修复
按目标尺寸重新定线宽、圆角和细节，而不是缩放路径；把大尺寸里靠细节才成立的部分删掉，换成该尺寸能站住的外形。

## 正例反例
正例：小尺寸版只留轮廓和一两处识别特征，笔画压在整像素上。
反例：直接把最大尺寸的图标缩成小图交付，一片灰。

## 证据与边界
> "We still need to specify optimised bitmaps for the smaller sizes to get the best quality" —— p.98
> "it will need to be tweaked or redrawn from scratch" —— p.43
> "with 3 pixels of padding on each side, which reduces the actual logo size to just 10px" —— p.43

边界：原书没说所有图标都得逐档重画——简单单色图形用矢量缩放仍可行（p.98）。p.73 说很多设计师先画最大再缩小，那说的是起稿顺序，不是最终交付；尺寸是整数倍时也要检查小尺寸，不能假定缩得动。
