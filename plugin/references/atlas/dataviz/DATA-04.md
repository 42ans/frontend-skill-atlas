---
id: DATA-04
type: rule
stance: constraint
title: 颜色不编码数值
summary: 红蓝谁更大没有意义，颜色只做分类
domain: dataviz
scope: [web]
platform: any
severity: P1
detect: render
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.121 / Ch.4 Focus Your Audience's Attention"
    relation: quote
    note: 问红蓝谁更大大没有意义
  - ref: storytelling-with-data
    loc: "p.121 / Ch.4 Focus Your Audience's Attention"
    relation: quote
    note: 能承载相对值的通道只有这几类
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
颜色不能用来编码数值大小。红和蓝谁「更大」不是有意义的问题，颜色只适合做分类区分。

## 为什么
原书：人会自发把定量值关联到部分前注意属性上（长线比短线值大），颜色不在其中——问「哪个更大，红还是蓝」本身没有意义。能承载数值的只有线长、空间位置，以及有限程度上的线宽、尺寸和强度（p.121）。

## 体征
用红→蓝的色相渐变表示金额高低，而不是同一色的深浅；或图例写「越红越差」，读者还是得猜深红和紫红哪个更差。灰度打印或色盲模拟后，大小关系整个消失。

## 修复
把承载数值的维度从色相换成长度（条形）、位置（折线/散点）或同一色的饱和度/明度（热图）。色相只用来区分类别，并且配图形、文字做第二重编码。

## 正例反例
正例：单元格用同一蓝色由浅到深表示百分比，旁边配 LOW–HIGH 色标。
反例：单元格按 1=红、2=橙、3=黄……10=紫的彩虹谱填色，读者看不出 6 和 7 谁大。

## 证据与边界
> "which is greater—red or blue?—this isn’t a meaningful question" —— p.121
> "line length, spatial position, or to a more limited extent, line width, size, and intensity can be used to reflect relative value" —— p.121

边界：原书说的是「能可靠读出数值的通道有限」，不是「图里不能有颜色」。同一色相的饱和度/明度被它列为可承载相对值的通道（p.121、p.58），所以热图不违反本条；违反的是用色相编码大小。与「颜色不能是唯一编码」（RU-CL-06）不同：那条管信息有没有第二重信号，这条管颜色能不能承载数量。
