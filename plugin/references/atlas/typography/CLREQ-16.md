---
id: CLREQ-16
type: rule
stance: constraint
severity: P2
title: 常规排版不用 ruby 标音
summary: 中文没有逐字注音的习惯，生僻字用括号不用 ruby
domain: typography
scope: [web]
platform: web
detect: judgment
source_tier: standard
evidence:
  - ref: clreq
    loc: "5.5.1.1 Indicating the pronunciation for Han characters（p.49）"
    relation: quote
    note: 教育语境之外不用 ruby 注音
    clause: "5.5.1.1 Indicating the pronunciation for Han characters（5.5.1 Usage of ruby）"
    url: "https://www.w3.org/TR/clreq/#h-indicating_pronunciation_for_chinese_characters"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

中文常规排版没有用 ruby 标音的习惯，连生僻字也几乎不标；要标也只是行内括号。

## 为什么

原文说注音主要服务教育语境（儿童母语者、学中文的外国人），因此「孤立的汉字很少注音」。它没有接着解释非教育场景的后果，只把适用范围划在教育语境里。

## 体征

产品文案给「饕」这类字加 <ruby>，行高被撑开一行，正文纵向节奏断掉；或全篇汉字上方浮着拼音，一屏只能读到一半内容。

## 修复

去掉 ruby，改写成「字（音）」的行内括注；只有面向儿童或语言学习者的读物才保留 ruby。

## 正例反例

- 正例：「饕餮（tāo tiè）」——行内括注，不撑行高。
- 反例：全站正文每个汉字上方带拼音，行高翻倍。

## 证据与边界

> "it is not regular practice in Chinese layout to use ruby for pronunciation outside these educational contexts" —— 5.5.1.1 Indicating the pronunciation for Han characters（p.49）

来源笔记 CLREQ-EMR-11。边界：原文限定在中文常规排版；对外汉语教材、儿童读物、方言注音是它明确承认的例外。这条约束「默认别用」，不是「不能用」。直排下的 ruby 位置（基文右侧）实现差异更大，落地需确认支持。
