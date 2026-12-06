---
id: DATA-15
type: technique
stance: suggestion
title: 一次只强调一条线
summary: 线太密时，一次只给一条上色加粗标注
domain: dataviz
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.245 / Ch.9 Case Studies"
    relation: quote
    note: 密集折线一次只强调一条
  - ref: designing-interfaces
    loc: "p.331"
    relation: quote
    note: 悬停时提亮该切片、压暗其余
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
线太多时，用前注意属性一次只强调一条线：给它上色、加粗，并在端点加标记和数值。

## 为什么
原书：密集折线（spaghetti graph）的解法之一，是「一次只强调一条线」——颜色、线宽、附加标记共同把注意力引到当前讲的那条线上（p.245–246）。

## 体征
一张图里十二条线全部彩色的「意大利面图」，没有一条被单独拎出来；或者同时高亮三条线，读者不知道先看哪条。

## 修复
一次只给一条线上色并加粗，其余压成浅灰；在强调的那条线端点加数据标记和数值。要讲好几条时按顺序逐次切换（现场讲解配合动画），每次只留一条亮的。强调旁边要有文字或旁白说明为什么强调它（p.246）。

## 正例反例
正例：十二条灰线里，只有「健康类」那条是蓝色粗线并标了数值，标题点出它涨得最多。
反例：十二条线十二种颜色同时高亮，读者不知道该看哪条。

## 证据与边界
> "use preattentive attributes to draw attention to a single line at a time" —— p.245
> "As the mouse rolls over an area of interest on the graphic, highlight that slice of data and dim the rest." —— p.331

边界：这条针对多系列密集图；只有两三个系列时，颜色区分本身还能用。原书还提醒高亮会让其他点更难看到（p.128），所以探索阶段别急着强调，解释阶段才用。强调必须配文字或旁白说明理由（p.246），否则读者只看到一条被加粗的线，不知道它为什么重要。
