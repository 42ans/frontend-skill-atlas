---
id: MOTION-17
type: rule
stance: suggestion
title: 变幅要能被察觉又不致迷失
summary: 整屏瞬换会让人迷路，太小的变化又没人看见
domain: motion
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: animation-at-work
    loc: "p.14"
    relation: quote
    note: 界面缺少面部与手势这些线索，两个极端都失败
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
变化幅度有两个失败端：整屏瞬时替换会让人失去方位感，幅度太小的变化则完全不会被察觉。设计要做的是把变化放进「能被看见、又不至于让人找不到自己」的那一段。

## 为什么
书里的判断是：网页大多还是「剪接式」的——直接换掉画面，这对用户不利。界面没有脸、没有手，缺少电影里那些天然的衔接线索；所以要么把变化做得足够连贯可读，要么它就会在一个方向上失败。见 p.14。

## 体征
点一下顶栏，整页刷白再出现，用户要重新扫一遍布局找原来那一块；或者只在一个角落抖两像素的小提示，谁都没注意到。两个症状出自同一个原因：幅度没有对准知觉。

## 修复
整屏级的变化加过渡，并保留方位线索（标题、当前位置、返回路径）；贴着操作发生处的局部提示，改到变化发生的位置、给够可见的幅度。

## 正例反例
正例：切换筛选条件时列表就地重排，原有项滑到新位置，用户眼跟得上。
反例：点「详情」整页闪白重绘，回来时列表已滚回顶部。

## 证据与边界
> "The web remains largely cut-driven, much to our users’ detriment. User interfaces lack faces, hands, and other cues. Sweeping screen changes can be disorienting, while smaller changes might go unnoticed entirely." —— p.14

边界：书只指出两端都错，没有给「多大才够」的数值。别把这条读成某个像素或毫秒阈值——那是要靠用户测试定的，本图谱也不替你定。
