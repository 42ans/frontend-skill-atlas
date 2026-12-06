---
id: RWD-16
type: rule
stance: constraint
title: 媒体查询本身不等于响应式
summary: 查询必须架在可伸缩的布局基础上
domain: layout
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: responsive-web-design
    loc: "p.108 / Ch.4 Media Queries"
    relation: quote
    note: 光有媒体查询不构成响应式设计
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
只叠加媒体查询并不等于响应式设计。查询必须架在可伸缩的布局（流式网格、弹性媒体）之上；否则它只是给固定宽度换了几个断点。

## 为什么
书用一句话否掉了这种错觉：光有媒体查询，构不成一个响应式设计（p.108）。固定宽度的版心在 320、768、1024 各写一遍，看起来「有断点」，但断点之间仍是硬跳——那仍是三套固定布局。

## 体征
每个断点里都是固定 px 的容器与栅格；断点之间窗口一变就出现横向滚动条或大片空白；内容宽度不会随窗口连续变化。

## 修复
先把网格、图片做成可伸缩的（百分比 + `max-width`），再用媒体查询处理「这一区间独有」的调整；评审时先看基础布局是否流式，再看断点。

## 正例反例
正例：流式列宽 + 两个断点调整列数，中间任何宽度都连续可读。
反例：三套固定宽度版心配三个查询，中间宽度只能硬撑。

## 证据与边界
> "However, media queries alone do not a responsive design make." —— p.108

边界：这条不是反对媒体查询——它仍然是必需的。它反对的是把「加了几个断点」当成工程完成。
