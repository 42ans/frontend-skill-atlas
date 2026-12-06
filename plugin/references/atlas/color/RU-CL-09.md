---
id: RU-CL-09
type: technique
stance: suggestion
title: 亮色要手挑，别用半透明白叠
summary: 需要更亮的同色时手动挑，别叠半透明白
domain: color
scope: [web]
platform: any
detect: scanner
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.176"
    relation: quote
    note: 亮色应手挑，而非半透明白
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
需要一个更亮的版本时，亮色要手动挑选，不要用半透明白叠出来。

## 为什么
原书未展开；笔记只记了这条做法与它「效果最好」的限定。

## 体征
按钮悬停时颜色从蓝变成发灰的浅蓝，跟旁边同色系的元素对不上；把叠加层去掉，它又跳回原来的蓝。

## 修复
把悬停/提亮从 `rgba(255,255,255,.15)` 叠加改成在色阶里预先挑好的更亮一支：从 blue-500 换到 blue-400，而不是往 blue-500 上盖白。

## 正例反例
正例：色阶里先定义 500/400/300 三档，交互只换档；反例：`background: rgba(255,255,255,0.15)` 盖在品牌色上做 hover。

## 证据与边界
> "Choose the lighter color by hand instead of using a semi-transparent white for best results" —— p.176

边界：原文是 for best results，是效果建议，不是禁令。半透明白做浮层遮罩、压暗背景时照用；这条只管「我要一个更亮的同色」这一种需求。
