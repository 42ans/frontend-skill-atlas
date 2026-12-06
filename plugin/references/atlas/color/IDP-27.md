---
id: IDP-27
type: rule
stance: suggestion
title: 链接与按钮共用一种可点色
summary: 链接与按钮共用一色，让该色本身表示可点
domain: color
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.210"
    relation: quote
    note: 链接是蓝的，按钮也该是蓝的
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
链接与按钮样式可以不同，但宜共用一种颜色，让这个颜色本身就表示「可点」。

## 为什么
颜色一旦和「可点」绑在一起，用户就不必先分辨这是链接还是按钮，才敢点。

## 体征
正文链接是蓝色，主按钮是绿色，图标按钮又用了紫色——同一个「可点」有三种颜色，用户每遇到一种都要重新学一遍。

## 修复
把按钮的填色从另一套色相改到与链接同一色相：链接用该色的文字色，按钮用同色实底白字，全站只留一种「可点色」。

## 正例反例
正例：链接蓝字、主按钮蓝底；反例：链接蓝、主按钮绿、侧栏按钮紫，各走各的色相。

## 证据与边界
> "if links should be blue, so should buttons: blue comes to mean clickable" —— p.210

边界：原文说的是「共用一种颜色」，不是所有可点元素必须长得一样；形状与填充仍可区分层级。危险/破坏性操作保留独立红色，那是语义而非「可点」，不在本条范围内。
