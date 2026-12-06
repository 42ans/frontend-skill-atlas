---
id: ATOM-13
type: principle
stance: suggestion
title: 结构与数据分离
summary: 改内容不动结构，改结构不必逐个实例改
domain: system
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: atomic-design
    loc: "p.67 / Ch.3 Tools of the Trade"
    relation: quote
    note: 解耦结构与数据，内容改动不牵动结构
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
把模式的结构和喂给它的数据分开：改内容不动结构，改结构不必逐个实例改。

## 为什么
原书说结构与内容互相影响，但耐用的系统会追求能容纳多种内容的、与内容无关的灵活模式。解耦之后，改内容不影响模式结构；改模式也不用因为每个实例的数据不同而逐个更新，时间与精力都省下来。

## 体征
每个实例都复制一份组件再把文字改掉；改一次布局要打开十几个页面文件；文案改动要走一次完整的开发发布。

## 修复
组件只描述结构：槽位、可选项、长度上限。内容从数据传入，示例内容单独维护，用真实数据生成变体。改文案的人只碰数据文件，不碰结构。

## 正例反例
正例：卡片只有结构，标题与图片从数据传入。
反例：为每个商品复制一份卡片，再逐个改文案。

## 证据与边界
> "Decoupling pattern structure and data allows us to keep things DRY" —— p.67

边界：原书在这里以模板与数据文件的分离为例，当时用具体工具演示；规则本身是结构与数据解耦，不绑定某种模板语言。解耦不等于结构可以无视内容——原书同时说两者仍会互相影响。
