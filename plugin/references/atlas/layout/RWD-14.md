---
id: RWD-14
type: rule
stance: suggestion
title: 窄断点只补该区间独有问题
summary: 宽断点的规则在小屏上仍然生效
domain: layout
scope: []
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: responsive-web-design
    loc: "p.102 / Ch.4 Media Queries"
    relation: quote
    note: 后一条查询只需处理该区间的独特问题
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
由宽到窄叠加断点时，更窄的那条查询只需要处理「该区间独有」的问题——因为更宽断点的规则在小屏上仍然生效。

## 为什么
书的推理是：两条查询的规则在最小端都会应用，所以第二条只需关照那些宽度不超过该值时特有的设计问题（p.102）。每多一层就重写一遍全部规则，覆盖链会越来越长，最后没人能说出某个宽度上到底哪条生效。

## 体征
每个断点里都重复声明字体、颜色、间距；小屏规则里堆满 `!important`；改一处要改四个断点。

## 修复
只在窄断点写差异（列数、可见性、字号档位），通用声明留在基础样式；把断点按「何时必须改变」而不是「设备宽度」来加。

## 正例反例
正例：基础单列，`min-width` 起加列，更窄处只调字号。
反例：三个断点各自把整套布局从头写一遍。

## 证据与边界
> "In other words, rules from both queries are applied at the smallest end of the resolution spectrum. As a result, our second query only needs to concern itself with the design problems unique to viewports no wider than 520px." —— p.102

边界：这条的前提是**叠加式**查询（`min-width` 递进）；若采用「互斥区间」（`min-width` + `max-width` 成对），每条查询都要写全，那是另一种结构——两者别混用。
