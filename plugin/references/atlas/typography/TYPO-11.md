---
id: TYPO-11
type: tell
stance: constraint
title: 字体加载不得造成布局跳动
summary: FOUT 可以留，要消的是 webfont 到位瞬间的版面位移
domain: typography
scope: [web]
platform: web
severity: P1
detect: render
source_tier: book
evidence:
  - ref: on-web-typography
    loc: "p.63 / Ch.3 Loaded assets"
    relation: quote
    note: 要避免的不是 FOUT，而是字体到位时的版面位移
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

字体加载过程不能让版面跳动：文字以回退字体先显示（FOUT）通常可以接受，真正要消除的是 webfont 到位那一刻的版面位移。

## 为什么

原书的因果是尺寸差：跳动通常来自系统字体下的排布与 webfont 的排布在字宽字高上的差异。FOUT 只是先看到别的字体，读者还能读；跳动则是阅读位置被抽走。

## 体征

弱网下先看到排成 6 行的正文块，字体一到变成 5 行，下面所有内容整体上移，正在读的那段从眼皮底下跳走；页脚位置、滚动条长度都跟着变，手指还在原来的位置。

## 修复

给文字容器预留与 webfont 一致的空间：用调过度量的回退字体（`size-adjust`、`ascent-override` 之类），或按 webfont 的度量给标题行高与列宽定值；再用 `font-display: swap` 让文字先出来，别等字体。回退字体选 x-height 与字宽最接近的一款。

## 正例反例

- 正例：回退字体与 webfont 的 x-height、字宽接近，切换时行数与位置不变，只有字形在换。
- 反例：回退用 Times、webfont 是一款宽体无衬线，切换瞬间正文从 7 行变 8 行，页脚和图片一起往下跳。

## 证据与边界

> "not FOUT but a jarring shift in the layout when a web font finishes loading" —— p.63

原书把这条说成「我最想避免的东西」，是作者个人的取舍，不是规范；它没给位移的量化阈值（CLS 那套是后来的度量）。同页它承认 FOUT 在某些人看来是特性，所以这条不禁止 FOUT，只禁止跳动。用 `font-display: optional` 让首屏彻底不切换字体也算满足本条，但那等于首访不显示 webfont。
