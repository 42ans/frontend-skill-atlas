---
id: DATA-06
type: rule
stance: constraint
title: 按 8% 与 0.5% 自查色盲
summary: 约 8% 男性、半个百分点女性色盲，多为红绿难分
domain: dataviz
scope: [web]
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.137 / Ch.4 Focus Your Audience's Attention"
    relation: quote
    note: 色盲比例与最常见的红绿难分
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
配色要按约 8% 的男性、半个百分点（0.5%）的女性色盲来自查；最常见的是分不清红色与绿色的深浅。

## 为什么
原书：约 8% 的男性和 half a percent 的女性色盲，最常见的表现是难以区分红色与绿色的深浅（p.137）。所以红绿并置要么换掉，要么补第二重线索。

## 体征
用红/绿一对颜色区分正负值或达标/未达标，且没有正负号、箭头、明度差；红绿色盲用户看到的是两块几乎一样的色块，灰度打印后同样失效。

## 修复
把红绿换成蓝橙（作者常用蓝表示正、橙表示负，p.137），或改成同一色相的深浅加正负号、箭头等第二重编码。上色后用色盲模拟器（Vischeck、Color Oracle，p.138）看一眼再交付。

## 正例反例
正例：增长用蓝色加向上箭头，下降用橙色加减号，颜色只是第三重提示。
反例：正负值只用红绿两色，没有符号也没有明度差。

## 证据与边界
> "Roughly 8% of men (including my husband and a former boss) and half a percent of women are colorblind." —— p.137

边界：比例是原书给的约数（Roughly），不是精确统计；half a percent 即 0.5%，原书没有写成分数形式。原书允许在红绿本身有含义时保留它们，但要求补第二重线索（p.137），所以这条不是「禁用红绿」，是「红绿不能是唯一区分」。
