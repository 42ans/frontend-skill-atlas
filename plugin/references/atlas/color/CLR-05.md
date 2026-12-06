---
id: CLR-05
type: rule
stance: suggestion
title: 颜色含义随文化变
summary: 同一颜色在不同文化里含义不同，状态色上线前按目标用户核对
domain: color
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.25 / 颜色的含义随文化变"
    relation: quote
    note: 同一种颜色在不同文化里含义不同，用颜色编码状态前要按目标用户核对
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

同一颜色在不同文化里含义不同，用颜色编码状态前要按目标用户核对。

## 为什么

作者的理由是含义来自文化约定，不是颜色本身。设计者熟悉的红绿语义，换一批用户就未必成立。

## 体征

- 红色在一处表示错误，在另一处表示吉利，用户不敢点。
- 绿色在部分市场被读成别的含义，通过状态被误读。
- 同一套状态色换语言上线，支持请求开始问“这个颜色是什么意思”。

## 修复

把用颜色编码的状态列出来（成功、失败、警告、进行中），逐个在目标市场找本地用户核对含义；含义不稳的地方补图标与文字，不只靠颜色。

## 正例反例

正例：状态同时给图标、文案与颜色，颜色只是最后一层。
反例：只靠红绿两个圆点区分成功与失败。

## 证据与边界

> "Different cultures attribute different meanings to colours." —— p.25

边界：讲跨文化语义差异，不否认红绿在多数场景的通用性；核对对象是目标用户，不是一张全球清单。
