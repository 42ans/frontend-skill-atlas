---
id: DATA-26
type: rule
stance: constraint
title: 预测与实际不能画成同一条线
summary: 预测段和实际段必须有可区分的视觉特征
domain: dataviz
scope: [web]
platform: any
severity: P1
detect: render
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.171"
    relation: quote
    note: 预测与实际画成一条线、没有任何区分
  - ref: storytelling-with-data
    loc: "p.171"
    relation: quote
    note: 用视觉线索把预测段与实际段区分开
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
把预测值和实际值画成一条没有任何区别的线是错误；要用视觉线索把预测段与实际段区分开。

## 为什么
原书未展开原因；它直接把「画成一条线、没有任何可区分的特征」判为错误，并建议用视觉线索做区分。

## 体征
预测段和实际段同色、同线宽、同实线，只在前者末端接上后者；一条线从头连到尾，看不出从哪里开始是预测。

## 修复
让两段在视觉上分开：线型、线宽或颜色至少改一项，并在交界处标注「预测开始」；不要只靠终点的小圆点暗示。

## 正例反例
正例：实际段实线，预测段换细虚线并在交界处断开。
反例：一条实线从头画到尾，末尾注一句「后半段为预测」。

## 证据与边界
> "I often see forecast and actual data plotted together as a single line, without any distinguishing aspects" —— p.171
> "We can leverage visual cues to draw a distinction between the actual and forecast data" —— p.171

边界：本条只要求预测与实际可区分，没有规定必须用哪种线型；虚线、点线、不同颜色都可以，只要读者不会把预测读成既成事实。
